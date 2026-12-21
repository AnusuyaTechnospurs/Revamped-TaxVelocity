import { createHash } from "node:crypto";
import type { NextApiRequest, NextApiResponse } from "next";
import type Stripe from "stripe";
import { paymentDemoSource, plans } from "@/data/payment-demo";
import { subscriptionConfirmationEmail } from "@/server/payment-demo-email";
import { billingEmail, confirmationMarker, formatStripeAmount, hostedInvoiceUrl, stripeTestClient, stripeTestKey } from "@/server/payment-demo-stripe";

const brevoEndpoint = "https://api.brevo.com/v3/smtp/email";
const maxWebhookBytes = 1024 * 1024;

export const config = { api: { bodyParser: false } };

async function readPayload(request: NextApiRequest) {
  const chunks: Buffer[] = [];
  let bytes = 0;

  for await (const part of request) {
    const chunk = Buffer.isBuffer(part) ? part : Buffer.from(part);
    bytes += chunk.length;
    if (bytes > maxWebhookBytes) throw new Error("Stripe event payload is too large.");
    chunks.push(chunk);
  }

  return Buffer.concat(chunks);
}

function subscriptionMetadata(invoice: Stripe.Invoice) {
  const legacyInvoice = invoice as Stripe.Invoice & {
    subscription_details?: { metadata?: Stripe.Metadata };
  };
  return invoice.parent?.subscription_details?.metadata ?? legacyInvoice.subscription_details?.metadata;
}

function confirmedPlan(invoice: Stripe.Invoice) {
  const { source, plan, cycle } = subscriptionMetadata(invoice) ?? {};
  if (invoice.livemode !== false || invoice.status !== "paid" || invoice.amount_paid <= 0
    || invoice.currency !== "usd" || invoice.billing_reason !== "subscription_create" || source !== paymentDemoSource
    || (plan !== "solo" && plan !== "growth") || (cycle !== "monthly" && cycle !== "annual")) return null;

  return `${plans[plan].name} (${cycle === "annual" ? "Annual" : "Monthly"})`;
}

function brevoIdempotencyKey(invoiceId: string) {
  // Brevo requires a UUID. Derive the same UUID for each retry of this invoice.
  const hash = createHash("sha256").update(confirmationMarker + ":" + invoiceId).digest("hex");
  return `${hash.slice(0, 8)}-${hash.slice(8, 12)}-4${hash.slice(13, 16)}-8${hash.slice(17, 20)}-${hash.slice(20, 32)}`;
}

async function sendConfirmation(invoice: Stripe.Invoice, plan: string, apiKey: string, sender: string, recipient: string) {
  const email = subscriptionConfirmationEmail({
    plan,
    amount: formatStripeAmount(invoice.amount_paid, invoice.currency),
    invoice: invoice.number ?? invoice.id,
    invoiceUrl: hostedInvoiceUrl(invoice.hosted_invoice_url),
  });

  const response = await fetch(brevoEndpoint, {
    method: "POST",
    headers: { "api-key": apiKey, "Content-Type": "application/json" },
    signal: AbortSignal.timeout(12_000),
    body: JSON.stringify({
      sender: { email: sender, name: "Tax Velocity" },
      ...email,
      messageVersions: [{ to: [{ email: recipient }] }],
      headers: { idempotencyKey: brevoIdempotencyKey(invoice.id) },
    }),
  });

  if (response.ok) return;
  const failure = await response.json().catch(() => null);
  if (failure?.code !== "duplicate_parameter") {
    throw new Error(`Brevo returned HTTP ${response.status}.`);
  }
}

export default async function webhook(request: NextApiRequest, response: NextApiResponse) {
  response.setHeader("Cache-Control", "no-store");
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Use POST for Stripe webhooks." });
  }

  const signature = request.headers["stripe-signature"];
  if (typeof signature !== "string") return response.status(400).json({ error: "Missing Stripe signature." });

  const key = stripeTestKey();
  const signingSecret = process.env.STRIPE_WEBHOOK_SECRET?.trim();
  if (!key || !signingSecret?.startsWith("whsec_")) {
    return response.status(503).json({ error: "The Stripe test webhook is not configured." });
  }

  const stripe = stripeTestClient(key);
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(await readPayload(request), signature, signingSecret);
  } catch {
    return response.status(400).json({ error: "Invalid Stripe webhook." });
  }

  if (event.livemode || event.type !== "invoice.paid" || !confirmedPlan(event.data.object)) {
    return response.status(200).json({ received: true, email: "ignored" });
  }

  if (process.env.PAYMENT_DEMO_EMAIL_ENABLED !== "true") {
    return response.status(200).json({ received: true, email: "disabled" });
  }

  const apiKey = process.env.BREVO_API_KEY?.trim();
  const sender = billingEmail(process.env.PAYMENT_DEMO_EMAIL_FROM?.trim() || "info@taxvelocity.ai");
  if (!apiKey || !sender) {
    return response.status(503).json({ error: "Set the Brevo key and sender to enable delivery." });
  }

  try {
    const invoice = await stripe.invoices.retrieve(event.data.object.id);
    const plan = confirmedPlan(invoice);
    if (!plan) return response.status(200).json({ received: true, email: "ignored" });
    if (invoice.metadata?.[confirmationMarker] === "accepted") {
      return response.status(200).json({ received: true, email: "already_sent" });
    }

    const recipient = billingEmail(invoice.customer_email);
    if (!recipient) return response.status(200).json({ received: true, email: "missing_recipient" });

    await sendConfirmation(invoice, plan, apiKey, sender, recipient);
    await stripe.invoices.update(invoice.id, { metadata: { [confirmationMarker]: "accepted" } });
    return response.status(200).json({ received: true, email: "accepted" });
  } catch (error) {
    console.error("Payment demo email failed", error instanceof Error ? error.name : "Unknown error");
    return response.status(502).json({ error: "The test confirmation could not be recorded. Stripe can retry this event." });
  }
}

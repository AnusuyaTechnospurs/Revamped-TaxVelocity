import type { NextApiRequest, NextApiResponse } from "next";
import { paymentDemoSource, plans } from "@/data/payment-demo";
import type { CheckoutVerification } from "@/data/payment-demo-billing";
import { billingEmail, confirmationMarker, hostedInvoiceUrl, stripeTestClient, stripeTestKey } from "@/server/payment-demo-stripe";

const stripeSessions = "https://api.stripe.com/v1/checkout/sessions";

type StripeSession = {
  livemode?: boolean;
  url?: string | null;
};

type CheckoutResponse = { url: string } | CheckoutVerification | { error: string };

function returnOrigin(request: NextApiRequest) {
  const provided = request.headers.origin;
  if (!provided) return null;

  try {
    const candidate = new URL(provided);
    const configured = process.env.PAYMENT_DEMO_ORIGIN;
    if (configured) {
      const trustedOrigin = new URL(configured).origin;
      return candidate.origin === trustedOrigin ? trustedOrigin : null;
    }
    const isLocal = candidate.hostname === "127.0.0.1" || candidate.hostname === "localhost";
    return isLocal && candidate.protocol === "http:" && candidate.host === request.headers.host
      ? candidate.origin
      : null;
  } catch {
    return null;
  }
}

async function createStripeSession(key: string, body: URLSearchParams) {
  const response = await fetch(stripeSessions, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}` },
    body,
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(`Stripe returned HTTP ${response.status}`);
  return await response.json() as StripeSession;
}

export const config = { api: { bodyParser: { sizeLimit: "4kb" } } };

export default async function checkout(request: NextApiRequest, response: NextApiResponse<CheckoutResponse>) {
  response.setHeader("Cache-Control", "no-store");

  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Use POST for test checkout." });
  }

  const origin = returnOrigin(request);
  if (!origin) return response.status(403).json({ error: "Checkout is unavailable from this origin." });

  const { action, plan, cycle, sessionId } = request.body ?? {};
  if (action === "verify") {
    if (typeof sessionId !== "string" || !/^cs_test_[A-Za-z0-9]{1,200}$/.test(sessionId)) {
      return response.status(400).json({ error: "Invalid Stripe test session." });
    }
  } else if (action !== "create" || (plan !== "solo" && plan !== "growth") || (cycle !== "monthly" && cycle !== "annual")) {
    return response.status(400).json({ error: "Select a valid plan and billing cycle." });
  }

  const key = stripeTestKey();
  if (!key) {
    return response.status(503).json({ error: "Add a Stripe test secret key to enable checkout." });
  }

  try {
    if (action === "verify") {
      const session = await stripeTestClient(key).checkout.sessions.retrieve(sessionId, { expand: ["invoice"] });
      const paid = session.livemode === false && session.mode === "subscription"
        && session.metadata?.source === paymentDemoSource && session.status === "complete"
        && session.payment_status === "paid";
      if (!paid) return response.status(200).json({ paid: false });

      const invoice = session.invoice;
      const paidInvoice = invoice && typeof invoice !== "string" && invoice.livemode === false && invoice.status === "paid"
        ? invoice : null;
      let email: Extract<CheckoutVerification, { paid: true }>["email"] = "pending";
      if (paidInvoice?.metadata?.[confirmationMarker] === "accepted") email = "sent";
      else if (process.env.PAYMENT_DEMO_EMAIL_ENABLED !== "true") email = "disabled";
      else if (paidInvoice && !billingEmail(paidInvoice.customer_email)) email = "missing_recipient";
      return response.status(200).json({ paid: true, invoiceUrl: hostedInvoiceUrl(paidInvoice?.hosted_invoice_url), email });
    }

    const selectedPlan = plan === "solo" ? plans.solo : plans.growth;
    const isAnnual = cycle === "annual";
    const amount = isAnnual ? selectedPlan.annual : selectedPlan.monthly;
    const checkoutPage = `${origin}/payment-demo`;
    const parameters = new URLSearchParams({
      mode: "subscription",
      "payment_method_types[0]": "card",
      "line_items[0][quantity]": "1",
      "line_items[0][price_data][currency]": "usd",
      "line_items[0][price_data][unit_amount]": String(amount * 100),
      "line_items[0][price_data][product_data][name]": `Tax Velocity ${selectedPlan.name} Demo`,
      "line_items[0][price_data][recurring][interval]": isAnnual ? "year" : "month",
      "metadata[source]": paymentDemoSource,
      "subscription_data[metadata][source]": paymentDemoSource,
      "subscription_data[metadata][plan]": plan,
      "subscription_data[metadata][cycle]": cycle,
      success_url: `${checkoutPage}/confirmation?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${checkoutPage}?checkout=cancelled`,
    });
    const session = await createStripeSession(key, parameters);
    if (session.livemode !== false || !session.url?.startsWith("https://checkout.stripe.com/")) {
      return response.status(502).json({ error: "Stripe did not return a test Checkout URL." });
    }
    return response.status(200).json({ url: session.url });
  } catch (error) {
    console.error("Stripe payment demo request failed", error instanceof Error ? error.message : "Unknown error");
    return response.status(502).json({ error: "Stripe could not complete the request. Please try again." });
  }
}

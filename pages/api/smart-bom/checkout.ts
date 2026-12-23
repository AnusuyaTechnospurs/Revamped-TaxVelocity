import type { NextApiRequest, NextApiResponse } from "next";
import { complexityFor, isProduct, products, validFormCount } from "@/app/smart-bom/pricing";
import { stripeCheckoutOrigin, stripeTestClient, stripeTestKey } from "@/server/payment-demo-stripe";

const source = "tax_velocity_smart_bom_demo";
const checkoutSessionId = /^cs_test_[A-Za-z0-9]{1,200}$/;

export const config = { api: { bodyParser: { sizeLimit: "4kb" } } };

export default async function checkout(request: NextApiRequest, response: NextApiResponse) {
  response.setHeader("Cache-Control", "no-store");
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Use POST for test checkout." });
  }

  const origin = stripeCheckoutOrigin(request.headers);
  if (!origin) return response.status(403).json({ error: "Checkout is unavailable from this origin." });

  const { action, product, count, sessionId } = request.body ?? {};
  const key = stripeTestKey();
  if (!key) return response.status(503).json({ error: "A Stripe sandbox key is required to open checkout." });

  try {
    const stripe = stripeTestClient(key);
    if (action === "verify") {
      if (typeof sessionId !== "string" || !checkoutSessionId.test(sessionId)) {
        return response.status(400).json({ error: "Invalid Stripe test session." });
      }

      const session = await stripe.checkout.sessions.retrieve(sessionId);
      if (session.livemode !== false || session.mode !== "payment" || session.metadata?.source !== source) {
        return response.status(404).json({ error: "Smart BOM test payment not found." });
      }
      const paid = session.status === "complete" && session.payment_status === "paid"
        && session.currency === "usd" && session.amount_total !== null && session.amount_total > 0;
      return response.status(200).json(paid ? { paid: true, totalCents: session.amount_total } : { paid: false });
    }

    if (action !== "create" || !isProduct(product) || !validFormCount(count)) {
      return response.status(400).json({ error: "Choose a valid product and number of forms." });
    }

    const level = complexityFor(count);
    const name = products.find(option => option.id === product)?.name;
    const page = `${origin}/smart-bom`;
    const cancel = new URLSearchParams({ checkout: "cancelled", product, count: String(count) });
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      allowed_payment_method_types: ["card"],
      line_items: [{
        quantity: 1,
        price_data: {
          currency: "usd",
          unit_amount: level.prices[product] * 100,
          product_data: { name: `Smart BOM · ${name}`, description: `${level.name} complexity · ${count} forms` },
        },
      }],
      metadata: { source, product, forms: String(count) },
      success_url: `${page}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${page}?${cancel}`,
    });
    if (session.livemode !== false || !session.url?.startsWith("https://checkout.stripe.com/")) {
      return response.status(502).json({ error: "Stripe did not return a sandbox Checkout URL." });
    }
    return response.status(200).json({ url: session.url });
  } catch (error) {
    if (action === "verify" && error instanceof Error && "statusCode" in error && error.statusCode === 404) {
      return response.status(404).json({ error: "Smart BOM test payment not found." });
    }
    console.error("Smart BOM sandbox checkout failed", error instanceof Error ? error.name : "Unknown error");
    return response.status(502).json({ error: "Stripe could not complete the request. Please try again." });
  }
}

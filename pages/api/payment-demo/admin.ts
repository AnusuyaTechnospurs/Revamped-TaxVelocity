import { createHash, timingSafeEqual } from "node:crypto";
import type { NextApiRequest, NextApiResponse } from "next";
import type Stripe from "stripe";
import { plans } from "@/data/payment-demo";
import type { BillingPage, BillingRow } from "@/data/payment-demo-billing";
import { formatStripeAmount, stripeTestClient, stripeTestKey } from "@/server/payment-demo-stripe";

const pageSize = 20;
const digest = (value: string) => createHash("sha256").update(value).digest();

function customerLabel(customer: Stripe.Subscription["customer"] | Stripe.Charge["customer"]) {
  if (!customer) return "Guest";
  if (typeof customer === "string") return customer;
  if ("deleted" in customer) return customer.id;
  return customer.email || customer.name || customer.id;
}

function subscriptionRow(subscription: Stripe.Subscription): BillingRow {
  const plan = subscription.metadata.plan;
  const prices = subscription.items.data.flatMap(({ price, quantity }) => price.unit_amount === null ? [] : [
    `${formatStripeAmount(price.unit_amount * (quantity ?? 1), price.currency)}${price.recurring ? ` / ${price.recurring.interval}` : ""}`,
  ]);

  return {
    id: subscription.id,
    customer: customerLabel(subscription.customer),
    detail: plan === "solo" || plan === "growth" ? plans[plan].name : "Subscription",
    amount: prices.join(" + ") || "Usage-based",
    status: subscription.status,
    date: subscription.created,
  };
}

function transactionRow(charge: Stripe.Charge): BillingRow {
  return {
    id: charge.id,
    customer: charge.billing_details.email || customerLabel(charge.customer),
    detail: charge.description || "Card payment",
    amount: formatStripeAmount(charge.amount, charge.currency),
    status: charge.refunded ? "refunded" : charge.amount_refunded > 0 ? "partially_refunded" : charge.status,
    date: charge.created,
    receiptUrl: charge.receipt_url?.startsWith("https://pay.stripe.com/receipts/") ? charge.receipt_url : undefined,
  };
}

export default async function billingAdmin(request: NextApiRequest, response: NextApiResponse<BillingPage | { error: string }>) {
  response.setHeader("Cache-Control", "private, no-store");
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return response.status(405).json({ error: "Use GET for billing records." });
  }

  const password = process.env.PAYMENT_DEMO_ADMIN_PASSWORD?.trim();
  const key = stripeTestKey();
  if (!password || password.length < 24 || !key) {
    return response.status(503).json({ error: "The sandbox billing admin is not configured." });
  }

  const authorization = request.headers.authorization;
  if (!authorization?.startsWith("Bearer ") || !timingSafeEqual(digest(authorization.slice(7)), digest(password))) {
    return response.status(401).json({ error: "Enter the billing admin password." });
  }

  const { view, after } = request.query;
  if (view !== "subscriptions" && view !== "transactions") return response.status(400).json({ error: "Choose a billing view." });
  const cursorPattern = view === "subscriptions" ? /^sub_[A-Za-z0-9]{1,150}$/ : /^ch_[A-Za-z0-9]{1,150}$/;
  if (after !== undefined && (typeof after !== "string" || !cursorPattern.test(after))) {
    return response.status(400).json({ error: "Invalid billing page cursor." });
  }

  try {
    const stripe = stripeTestClient(key);
    const options = { limit: pageSize, starting_after: after, expand: ["data.customer"] };
    if (view === "subscriptions") {
      const page = await stripe.subscriptions.list({ ...options, status: "all" });
      return response.status(200).json({
        rows: page.data.filter(item => !item.livemode).map(subscriptionRow),
        next: page.has_more ? (page.data.at(-1)?.id ?? null) : null,
      });
    }

    const page = await stripe.charges.list(options);
    return response.status(200).json({
      rows: page.data.filter(item => !item.livemode).map(transactionRow),
      next: page.has_more ? (page.data.at(-1)?.id ?? null) : null,
    });
  } catch (error) {
    console.error("Payment demo billing lookup failed", error instanceof Error ? error.name : "Unknown error");
    return response.status(502).json({ error: "Could not load billing records from Stripe." });
  }
}

import Stripe from "stripe";
import type { NextApiRequest } from "next";

export const confirmationMarker = "tax_velocity_demo_confirmation_email";
const emailAddress = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/;

export function billingEmail(value?: string | null) {
  const email = value?.trim();
  return email && emailAddress.test(email) ? email : null;
}

export function stripeTestKey() {
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  return key && /^(sk|rk)_test_/.test(key) ? key : null;
}

export function stripeTestClient(key: string) {
  return new Stripe(key, { timeout: 10_000, maxNetworkRetries: 1 });
}

export function stripeCheckoutOrigin({ origin, host }: NextApiRequest["headers"]) {
  if (!origin) return null;

  try {
    const candidate = new URL(origin);
    const configured = process.env.PAYMENT_DEMO_ORIGIN;
    if (configured) {
      const trustedOrigin = new URL(configured).origin;
      return candidate.origin === trustedOrigin ? trustedOrigin : null;
    }

    const local = candidate.hostname === "127.0.0.1" || candidate.hostname === "localhost";
    return local && candidate.protocol === "http:" && candidate.host === host ? candidate.origin : null;
  } catch {
    return null;
  }
}

export function hostedInvoiceUrl(url?: string | null) {
  return url?.startsWith("https://invoice.stripe.com/") ? url : null;
}

export function formatStripeAmount(amount: number, currency: string) {
  const code = currency.toUpperCase();
  const formatter = new Intl.NumberFormat("en-US", { style: "currency", currency: code });
  const decimals = code === "ISK" || code === "UGX" ? 2 : (formatter.resolvedOptions().maximumFractionDigits ?? 2);
  return formatter.format(amount / 10 ** decimals);
}

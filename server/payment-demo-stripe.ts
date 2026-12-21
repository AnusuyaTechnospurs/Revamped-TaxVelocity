import Stripe from "stripe";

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

export function hostedInvoiceUrl(url?: string | null) {
  return url?.startsWith("https://invoice.stripe.com/") ? url : null;
}

export function formatStripeAmount(amount: number, currency: string) {
  const code = currency.toUpperCase();
  const formatter = new Intl.NumberFormat("en-US", { style: "currency", currency: code });
  const decimals = code === "ISK" || code === "UGX" ? 2 : (formatter.resolvedOptions().maximumFractionDigits ?? 2);
  return formatter.format(amount / 10 ** decimals);
}

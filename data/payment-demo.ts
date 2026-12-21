export const billingCycles = ["monthly", "annual"] as const;
export type BillingCycle = (typeof billingCycles)[number];
export const paymentDemoSource = "tax_velocity_payment_demo";

export const plans = {
  solo: {
    name: "Solo",
    monthly: 149,
    annual: 1428,
    description: "For solo practitioners and small offices who need accurate, automated document processing without enterprise overhead or IT complexity.",
    features: [
      "Up to 500 documents processed per month",
      "OCR extraction for 50+ document types",
      "Automated validation and anomaly flagging",
      "QuickBooks and basic tax software export",
      "Full audit trail on every document",
    ],
    unavailable: ["Risk detection dashboard", "Additional integrations", "Team workspace"],
  },
  growth: {
    name: "Growth",
    monthly: 499,
    annual: 4788,
    description: "For growing firms ready to automate document processing across the entire team and integrate with their primary tax preparation platform.",
    features: [
      "Everything in Solo",
      "Up to 5,000 documents per month",
      "Up to 10 users with role-based access",
      "Drake, Lacerte, and CCH Axcess integrations",
      "Practice-wide processing dashboard",
      "Cross-document reconciliation engine",
      "Priority email and chat support",
    ],
    unavailable: ["Custom AI fine-tuning"],
  },
} as const;

export type Plan = keyof typeof plans;

export const enterpriseFeatures = [
  "Everything in Growth",
  "Unlimited document volume",
  "Unlimited users and offices",
  "Custom extraction models",
  "SAML SSO and directory sync",
  "Dedicated customer success manager and named SLA",
  "US, EU, or Canadian data residency",
  "White-glove onboarding and training",
];

export function formatPrice(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

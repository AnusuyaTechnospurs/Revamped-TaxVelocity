export type CheckoutVerification =
  | { paid: false }
  | { paid: true; invoiceUrl: string | null; email: "sent" | "pending" | "disabled" | "missing_recipient" };

export type BillingView = "subscriptions" | "transactions";

export type BillingRow = {
  id: string;
  customer: string;
  detail: string;
  amount: string;
  status: string;
  date: number;
  receiptUrl?: string;
};

export type BillingPage = { rows: BillingRow[]; next: string | null };

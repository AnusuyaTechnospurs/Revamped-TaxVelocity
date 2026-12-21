import type { Metadata } from "next";
import Link from "next/link";
import { BillingAdmin } from "./billing-admin";
import styles from "../pricing.module.css";

export const metadata: Metadata = {
  title: "Billing Admin | Tax Velocity",
  robots: { index: false, follow: false },
};

export default function BillingAdminPage() {
  return (
    <main id="main" className={styles.section}>
      <div className="wrap">
        <header className={styles.heading}>
          <h1>Billing Admin</h1>
          <p>Subscriptions and transactions from the Stripe sandbox.</p>
        </header>
        {process.env.STATIC_DEMO_BUILD === "true"
          ? <p className={styles.notice}>Run the Next.js server to access sandbox billing records.</p>
          : <BillingAdmin />}
        <Link href="/payment-demo" className={styles.backLink}>Back to Payment Demo</Link>
      </div>
    </main>
  );
}

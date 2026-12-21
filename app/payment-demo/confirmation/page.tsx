import type { Metadata } from "next";
import { Suspense } from "react";
import { PaymentConfirmation } from "./payment-confirmation";
import styles from "../pricing.module.css";

export const metadata: Metadata = {
  title: "Payment Confirmation | Tax Velocity",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function PaymentConfirmationPage() {
  return <main id="main" className={styles.section}>
    <div className="wrap">
      <section className={styles.confirmation} aria-labelledby="payment-confirmation-title">
        {process.env.STATIC_DEMO_BUILD === "true"
          ? <h1 id="payment-confirmation-title">Payment confirmation requires the Next.js server</h1>
          : <Suspense fallback={<h1 id="payment-confirmation-title">Verifying your payment…</h1>}>
            <PaymentConfirmation />
          </Suspense>}
      </section>
    </div>
  </main>;
}

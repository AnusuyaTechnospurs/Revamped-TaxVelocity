import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckoutCancelled, PricingPlans } from "./pricing-plans";
import styles from "./pricing.module.css";

export const metadata: Metadata = {
  title: "Payment Demo | Tax Velocity",
  robots: { index: false, follow: false },
};

export default function PaymentDemoPage() {
  return (
    <main id="main" className={styles.section}>
      <div className="wrap">
        <header className={styles.heading}>
          <h1>Tax Velocity Payment Demo</h1>
          <p>Try Stripe Checkout with a test card. No real charges.</p>
        </header>
        <Suspense>
          <CheckoutCancelled />
        </Suspense>
        <PricingPlans staticExport={process.env.STATIC_DEMO_BUILD === "true"} />
      </div>
    </main>
  );
}

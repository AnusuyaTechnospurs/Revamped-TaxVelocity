"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  billingCycles, enterpriseFeatures, formatPrice, plans,
  type BillingCycle, type Plan,
} from "@/data/payment-demo";
import styles from "./pricing.module.css";

const checkoutEndpoint = "/api/payment-demo/checkout";
const salesEmail = "mailto:sales@taxvelocity.ai?subject=Tax%20Velocity%20Enterprise";
const planIds = ["solo", "growth"] as const;

export function CheckoutReturn() {
  const params = useSearchParams();
  const sessionId = params?.get("session_id");
  const [result, setResult] = useState<{ id: string; message: string } | null>(null);

  useEffect(() => {
    if (!sessionId) return;
    const controller = new AbortController();

    async function verify(id: string) {
      try {
        const response = await fetch(checkoutEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "verify", sessionId: id }),
          signal: controller.signal,
        });
        const data = await response.json();
        const message = response.ok && data.paid === true
          ? "Stripe confirmed your test payment."
          : "Stripe hasn’t confirmed a test payment for this session.";
        setResult({ id, message });
      } catch {
        if (!controller.signal.aborted) {
          setResult({ id, message: "The test payment could not be verified. Refresh to try again." });
        }
      }
    }

    void verify(sessionId);
    return () => controller.abort();
  }, [sessionId]);

  if (!sessionId && params?.get("checkout") !== "cancelled") return null;

  return <p className={styles.notice} role="status">
    {sessionId
      ? (result?.id === sessionId ? result.message : "Verifying your test payment…")
      : "Checkout was cancelled. Select a plan to try again."}
  </p>;
}

function FeatureList({ features, unavailable = [] }: {
  features: readonly string[];
  unavailable?: readonly string[];
}) {
  return <ul className={styles.features}>
    {features.map(feature => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}
    {unavailable.map(feature => (
      <li key={feature} className={styles.unavailable}>
        <span aria-hidden="true">–</span><span className="sr-only">Unavailable. </span>{feature}
      </li>
    ))}
  </ul>;
}

export function PricingPlans({ staticExport }: { staticExport: boolean }) {
  const [cycle, setCycle] = useState<BillingCycle>("annual");
  const [pending, setPending] = useState<Plan | null>(null);
  const [error, setError] = useState("");
  const annual = cycle === "annual";

  async function startCheckout(plan: Plan) {
    setPending(plan);
    setError("");
    try {
      const response = await fetch(checkoutEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "create", plan, cycle }),
      });
      const data = await response.json();
      if (!response.ok || typeof data.url !== "string") {
        setError(typeof data.error === "string" ? data.error : "Could not open Stripe Checkout. Please try again.");
      } else {
        window.location.assign(data.url);
        return;
      }
    } catch {
      setError("Could not open Stripe Checkout. Please try again.");
    }
    setPending(null);
  }

  return (
    <>
      <fieldset className={styles.cycle} disabled={pending !== null}>
        <legend className="sr-only">Billing cycle</legend>
        {billingCycles.map(option => (
          <label key={option} className={styles.cycleOption}>
            <input type="radio" name="billing-cycle" value={option} checked={cycle === option}
              onChange={() => { setCycle(option); setError(""); }} />
            <span>{option === "monthly" ? "Monthly" : <>Annual <small>Save 20%</small></>}</span>
          </label>
        ))}
      </fieldset>
      {staticExport && <p className={styles.notice}>Run the Next.js server to try Stripe test checkout.</p>}
      {error && <p className={styles.notice} role="alert">{error}</p>}
      <div className={styles.grid}>
        {planIds.map(planId => {
          const plan = plans[planId];
          const popular = planId === "growth";
          return (
            <article key={planId} className={popular ? `${styles.card} ${styles.popular}` : styles.card}>
              {popular && <span className={styles.badge}>Most popular</span>}
              <h2>{plan.name}</h2>
              <p className={styles.price}>{formatPrice(annual ? plan.annual / 12 : plan.monthly)}</p>
              <p className={styles.billingNote}>
                {annual ? <>per month · {formatPrice(plan.annual)} billed annually</> : "per month, billed monthly"}
              </p>
              <p className={styles.description}>{plan.description}</p>
              <FeatureList features={plan.features} unavailable={plan.unavailable} />
              <div className={styles.actions}>
                <button type="button" className={popular ? `button ${styles.cta}` : `button ${styles.cta} ${styles.outline}`}
                  disabled={staticExport || pending !== null} onClick={() => void startCheckout(planId)}>
                  {pending === planId ? "Opening checkout…" : "Start Your Free Trial"}
                </button>
                <small>Stripe test card required</small>
              </div>
            </article>
          );
        })}
        <article className={styles.card}>
          <h2>Enterprise</h2>
          <p className={styles.price}>Custom</p>
          <p className={styles.billingNote}>Per-seat pricing · Volume discounts</p>
          <p className={styles.description}>For large and multi-office firms with high document volume, complex workflows, or requirements for custom extraction models, SSO, or dedicated infrastructure.</p>
          <FeatureList features={enterpriseFeatures} />
          <div className={styles.actions}>
            <a className={`button ${styles.cta} ${styles.outline}`} href={salesEmail}>Talk to Sales</a>
            <small>Custom pricing and onboarding</small>
          </div>
        </article>
      </div>
    </>
  );
}

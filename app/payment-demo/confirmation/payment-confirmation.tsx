"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { CheckoutVerification } from "@/data/payment-demo-billing";
import styles from "../pricing.module.css";

const maxAttempts = 7;
const pollDelay = 2000;
const redirectDelay = 2500;

type Status = {
  sessionId: string;
  confirmation?: CheckoutVerification;
  finished: boolean;
};

export function PaymentConfirmation() {
  const params = useSearchParams();
  const sessionId = params?.get("session_id");
  const validSession = typeof sessionId === "string" && /^cs_test_[A-Za-z0-9]{1,200}$/.test(sessionId);
  const [status, setStatus] = useState<Status | null>(null);
  const currentStatus = status?.sessionId === sessionId ? status : null;
  const confirmation = currentStatus?.confirmation;
  const invoiceUrl = confirmation?.paid ? confirmation.invoiceUrl : null;
  const redirectUrl = currentStatus?.finished ? invoiceUrl : null;

  useEffect(() => {
    if (!validSession) return;
    const controller = new AbortController();
    let retry: number | undefined;
    let lastConfirmation: CheckoutVerification | undefined;

    async function verify(id: string, attempt: number) {
      try {
        const response = await fetch("/api/payment-demo/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "verify", sessionId: id }),
          signal: controller.signal,
        });
        if (response.ok) lastConfirmation = await response.json() as CheckoutVerification;
      } catch {
        if (controller.signal.aborted) return;
      }
      if (controller.signal.aborted) return;

      const invoiceReady = lastConfirmation?.paid && lastConfirmation.invoiceUrl && lastConfirmation.email !== "pending";
      const finished = Boolean(invoiceReady) || attempt >= maxAttempts;
      setStatus({ sessionId: id, confirmation: lastConfirmation, finished });
      if (!finished) retry = window.setTimeout(() => void verify(id, attempt + 1), pollDelay);
    }

    void verify(sessionId, 1);
    return () => {
      controller.abort();
      window.clearTimeout(retry);
    };
  }, [sessionId, validSession]);

  useEffect(() => {
    if (!redirectUrl) return;
    const timer = window.setTimeout(() => window.location.replace(redirectUrl), redirectDelay);
    return () => window.clearTimeout(timer);
  }, [redirectUrl]);

  if (!validSession || (currentStatus?.finished && !confirmation?.paid)) {
    return <>
      <h1 id="payment-confirmation-title">Payment could not be verified</h1>
      <p role="status">{validSession ? "Refresh to check your payment again." : "Open the confirmation link from Stripe Checkout."}</p>
    </>;
  }

  if (!confirmation?.paid) return <h1 id="payment-confirmation-title" role="status">Verifying your payment…</h1>;

  return <>
    <h1 id="payment-confirmation-title">Test payment successful</h1>
    <p role="status">
      {confirmation.email === "sent" && "Your subscription confirmation email was sent. "}
      {confirmation.email === "pending" && (currentStatus?.finished ? "Your confirmation email is still pending. " : "Sending your confirmation email… ")}
      {confirmation.email === "missing_recipient" && "Stripe did not record a billing email for this payment. "}
      {redirectUrl ? "Redirecting to your Stripe invoice…" : !invoiceUrl && (
        currentStatus?.finished ? "The invoice link is unavailable. Refresh to check again." : "Preparing your Stripe invoice…"
      )}
    </p>
    {invoiceUrl && <div className={styles.confirmationActions}>
      <a className="button button-small" href={invoiceUrl} referrerPolicy="no-referrer">Open Stripe invoice now</a>
    </div>}
  </>;
}

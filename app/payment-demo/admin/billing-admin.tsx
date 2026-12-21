"use client";

import { useState, type FormEvent } from "react";
import type { BillingPage, BillingRow, BillingView } from "@/data/payment-demo-billing";
import styles from "../pricing.module.css";

const viewLabels = { subscriptions: "Subscriptions", transactions: "Transactions" } as const;
const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" });

export function BillingAdmin() {
  const [password, setPassword] = useState("");
  const [credential, setCredential] = useState("");
  const [view, setView] = useState<BillingView>("subscriptions");
  const [rows, setRows] = useState<BillingRow[]>([]);
  const [next, setNext] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function load(which: BillingView, token: string, cursor?: string) {
    setBusy(true);
    setError("");
    const query = new URLSearchParams({ view: which });
    if (cursor) query.set("after", cursor);
    try {
      const response = await fetch(`/api/payment-demo/admin?${query}`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      });
      const data: BillingPage | { error: string } = await response.json();
      if (!response.ok || "error" in data) {
        if (response.status === 401) setCredential("");
        setError("error" in data ? data.error : "Could not load the billing records.");
        return;
      }
      setCredential(token);
      setPassword("");
      setView(which);
      setRows(previous => cursor ? [...previous, ...data.rows] : data.rows);
      setNext(data.next);
    } catch {
      setError("Could not load the billing records.");
    } finally {
      setBusy(false);
    }
  }

  function unlock(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void load("subscriptions", password);
  }

  return (
    <>
      {!credential ? (
        <form className={styles.adminAccess} onSubmit={unlock}>
          <label htmlFor="billing-password">Admin password</label>
          <input id="billing-password" type="password" autoComplete="current-password" value={password}
            required disabled={busy} onChange={event => setPassword(event.target.value)} />
          <button className="button button-small" disabled={busy}>{busy ? "Checking access…" : "View billing records"}</button>
        </form>
      ) : (
        <>
          <div className={styles.adminControls}>
            <div role="group" aria-label="Billing records">
              {(Object.keys(viewLabels) as BillingView[]).map(which =>
                <button key={which} type="button" aria-pressed={which === view} disabled={busy}
                  onClick={() => void load(which, credential)}>{viewLabels[which]}</button>
              )}
            </div>
            <button type="button" className="text-button" disabled={busy} onClick={() => {
              setCredential("");
              setRows([]);
              setNext(null);
              setError("");
            }}>Lock billing records</button>
          </div>
          <div className={styles.billingTable} aria-busy={busy}>
            <table>
              <caption>{viewLabels[view]}</caption>
              <thead>
                <tr>
                  <th scope="col">Created</th><th scope="col">Customer</th><th scope="col">{view === "subscriptions" ? "Plan" : "Payment"}</th>
                  <th scope="col">Amount</th><th scope="col">Status</th>
                  {view === "transactions" && <th scope="col">Receipt</th>}
                </tr>
              </thead>
              <tbody>{rows.map(row => (
                <tr key={row.id}>
                  <td>{dateFormat.format(new Date(row.date * 1000))}</td>
                  <td>{row.customer}</td>
                  <td>{row.detail}<small>{row.id}</small></td>
                  <td>{row.amount}</td>
                  <td className={styles.billingStatus}>{row.status.replaceAll("_", " ")}</td>
                  {view === "transactions" && <td>
                    {row.receiptUrl ? <a href={row.receiptUrl} target="_blank" rel="noreferrer">View receipt</a> : "—"}
                  </td>}
                </tr>
              ))}</tbody>
            </table>
            {rows.length === 0 && <p className={styles.billingEmpty}>No {view} in the Stripe sandbox.</p>}
          </div>
          {next && <button type="button" disabled={busy} className="button button-small"
            onClick={() => void load(view, credential, next)}>{busy ? "Loading…" : "Load more"}</button>}
        </>
      )}
      {error && <p className={styles.notice} role="alert">{error}</p>}
    </>
  );
}

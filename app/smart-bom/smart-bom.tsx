"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { billItems, complexityFor, formCapacity, includedForms, isProduct, levels, minimumForms, price, products, validFormCount, type Level, type Product } from "./pricing";
import styles from "./smart-bom.module.css";

const steps = ["Product", "Complexity", "Bill"] as const;
type Step = typeof steps[number];
const checkoutEndpoint = "/api/smart-bom/checkout";
const heading = {
  Product: {
    title: "What does this return need?",
    description: "Pick one product, or take both together for less.",
  },
  Complexity: {
    title: "How complex is the return?",
    description: "Choose a level, or count the tax forms and we will find it.",
  },
};

function ProductCards({ selected, select }: { selected: Product; select: (product: Product) => void }) {
  const first = levels[0].prices;
  const last = levels[levels.length - 1].prices;
  return (
    <fieldset className={styles.productCards}>
      <legend className="sr-only">Choose a product</legend>
      {products.map(({ id, name, description }) => (
        <label key={id} className={styles.productCard} data-selected={id === selected}>
          <input className={styles.radio} type="radio" name="bom-product" value={id} checked={id === selected}
            onChange={() => select(id)} aria-label={name} />
          <span className={styles.selection} aria-hidden="true" />
          <span className={styles.productIcon} data-product={id} aria-hidden="true">
            {id !== "review" && <span className={styles.document}><i /><i /><i /><i /></span>}
            {id !== "prep" && <span className={styles.review}><span className={styles.check} /></span>}
          </span>
          <strong className={styles.productName}>{name}</strong>
          <span className={styles.muted}>{description}</span>
          <span className={styles.range}>
            <strong>{price(first[id])} to {price(last[id])}</strong>
            <small className={id === "both" ? styles.saving : styles.muted}>
              {id === "both" ? "Saves $2 to $20 on buying separately" : "Depends on complexity"}
            </small>
          </span>
        </label>
      ))}
    </fieldset>
  );
}

function ComplexityCards({ count, level, product, setCount }: {
  count: number; level: Level; product: Product; setCount: (count: number) => void;
}) {
  return (
    <>
      <fieldset className={styles.complexityCards}>
        <legend className="sr-only">Choose a complexity level</legend>
        {levels.map((option, index) => {
          const previousLimit = levels[index - 1]?.limit ?? 0;
          return (
            <label key={option.name} className={styles.complexityCard} data-selected={option === level}>
              <input className={styles.radio} type="radio" name="bom-level" value={option.name} checked={option === level}
                onChange={() => setCount(option.count)} aria-label={option.name} />
              <strong>{option.name}</strong>
              <span className={styles.muted}>{option.description}</span>
              <span className={styles.formMarks} aria-hidden="true">
                {Array.from({ length: option.slots }, (_, mark) => (
                  <span key={mark} data-filled={count > previousLimit + mark} />
                ))}
              </span>
              <b className={styles.levelPrice}>{price(option.prices[product])}</b>
            </label>
          );
        })}
      </fieldset>
      <div className={styles.counterPanel}>
        <div>
          <strong id="bom-count-label">Number of tax forms</strong>
          <div className={styles.counter} role="group" aria-labelledby="bom-count-label">
            <button type="button" onClick={() => setCount(count - 1)} disabled={count <= minimumForms} aria-label="Remove one form">−</button>
            <output aria-label="Number of tax forms">{count}</output>
            <button type="button" onClick={() => setCount(count + 1)} aria-label="Add one form">+</button>
          </div>
        </div>
        <p>{formCapacity(count, level, product)}</p>
      </div>
    </>
  );
}

function Summary({ product, step, level, count, next }: {
  product: Product; step: "Product" | "Complexity"; level: Level; count: number; next: () => void;
}) {
  const estimate = step === "Product";
  const displayedLevel = estimate ? levels[0] : level;
  return (
    <aside className={styles.summary} aria-labelledby="bom-summary-title">
      <h2 id="bom-summary-title">Your bill so far</h2>
      <dl className={styles.summaryRows}>
        {billItems(displayedLevel, product).map(({ name, amount }) => (
          <div key={name} className={amount < 0 ? styles.saving : undefined}>
            <dt>{name}</dt><dd>{estimate && "from "}{price(amount, !estimate)}</dd>
          </div>
        ))}
        <div className={styles.summaryComplexity}>
          <dt>Complexity</dt><dd>{estimate ? "Next step" : `${level.name}, ${count} forms`}</dd>
        </div>
      </dl>
      <div className={styles.summaryTotal}>
        <strong>{estimate ? "Total from" : "Total"}</strong>
        <output aria-label={estimate ? "Estimated total from" : "Total"}>{price(displayedLevel.prices[product])}</output>
      </div>
      <button type="button" className={styles.primary} onClick={next}>{estimate ? "Choose complexity" : "See the bill"}</button>
    </aside>
  );
}

function Bill({ level, product, count, select, approve, titleRef, pending, notice, staticExport }: {
  level: Level; product: Product; count: number; select: (level: Level, product: Product) => void; approve: () => void;
  titleRef: React.RefObject<HTMLHeadingElement | null>;
  pending: boolean; notice: string; staticExport: boolean;
}) {
  const total = level.prices[product];
  return (
    <>
      <section className={styles.invoice} aria-labelledby="bom-title">
        <h1 id="bom-title" ref={titleRef} tabIndex={-1}>Your Smart BOM</h1>
        <p className={styles.intro}>One tax return, {level.name} complexity, {count} forms</p>
        <table className={styles.items}>
          <thead><tr><th scope="col">Item</th><th scope="col">Complexity</th><th scope="col">Price</th></tr></thead>
          <tbody>
            {billItems(level, product).map(({ name, description, amount }) => (
              <tr key={name} className={amount < 0 ? styles.saving : undefined}>
                <th scope="row"><strong>{name}</strong><small>{description}</small></th>
                <td>{amount > 0 && level.name}</td>
                <td><strong>{price(amount, true)}</strong></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className={styles.invoiceTotal}>
          <div><h2>Total to pay</h2><p className={styles.muted}>Before any taxes or fees</p></div>
          <output aria-label="Total to pay">{price(total, true)} <small>USD</small></output>
        </div>
        <button type="button" className={styles.primary} disabled={pending || staticExport} onClick={approve}>
          {pending ? "Opening Stripe Checkout…" : `Approve and pay ${price(total, true)}`}
        </button>
        {notice && <p className={styles.notice} role="status">{notice}</p>}
        {staticExport && <p className={styles.notice}>Run the Next.js server to try Stripe test checkout.</p>}
      </section>
      <aside className={styles.options} aria-labelledby="bom-options-title">
        <h2 id="bom-options-title">Need something different?</h2>
        <p className={styles.muted}>Tap any price to update the bill.</p>
        <table className={styles.priceTable}>
          <thead><tr><th scope="col">Forms</th><th scope="col">ClearPrep</th><th scope="col">Smart<br />Review</th><th scope="col">Both</th></tr></thead>
          <tbody>
            {levels.map(option => (
              <tr key={option.name}>
                <th scope="row">{option.name}<small>{option.range}</small></th>
                {products.map(({ id, name }) => (
                  <td key={id}>
                    <button type="button" aria-pressed={level === option && product === id}
                      aria-label={`${option.name} ${name}, ${price(option.prices[id])}`}
                      disabled={pending}
                      onClick={() => select(option, id)}>{price(option.prices[id])}</button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p>{formCapacity(count, level, product)}</p>
      </aside>
    </>
  );
}

function BomDialog({ dialogRef, title, id, children }: {
  dialogRef: React.RefObject<HTMLDialogElement | null>; title: string; id: string; children: ReactNode;
}) {
  return (
    <dialog className={styles.dialog} ref={dialogRef} aria-labelledby={id}
      onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
      <div className={styles.dialogContent}>
        <header>
          <h2 id={id}>{title}</h2>
          <form method="dialog"><button type="submit" className={styles.close} aria-label="Close dialog" /></form>
        </header>
        {children}
      </div>
    </dialog>
  );
}

export function SmartBom({ initialProduct = "both", initialCount = levels[1].count, cancelled = false, staticExport }: {
  initialProduct?: Product; initialCount?: number; cancelled?: boolean; staticExport: boolean;
}) {
  const [step, setStep] = useState<Step>(cancelled ? "Bill" : "Product");
  const [product, setProduct] = useState<Product>(initialProduct);
  const [count, setCount] = useState<number>(initialCount);
  const [visitedComplexity, setVisitedComplexity] = useState(cancelled);
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState(cancelled ? "Checkout was canceled. Your bill is ready to review." : "");
  const level = complexityFor(count);
  const formsDialog = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  function goTo(step: Step) {
    if (step !== "Product") setVisitedComplexity(true);
    setNotice("");
    setStep(step);
    window.scrollTo(0, 0);
    requestAnimationFrame(() => titleRef.current?.focus({ preventScroll: true }));
  }

  async function approve() {
    setPending(true);
    setNotice("");
    try {
      const response = await fetch(checkoutEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "create", product, count }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (response.ok && typeof result.url === "string" && result.url.startsWith("https://checkout.stripe.com/")) {
        window.location.assign(result.url);
        return;
      }
      setNotice(typeof result.error === "string" ? result.error : "Could not open Stripe Checkout. Please try again.");
    } catch {
      setNotice("Could not open Stripe Checkout. Please try again.");
    }
    setPending(false);
  }

  return (
    <div className={styles.demo}>
      <header className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span className={styles.wordmark}>TaxVelocity</span>
          <nav className={styles.steps} aria-label="Smart BOM steps">
            {steps.map(item => (
              <button type="button" key={item} aria-current={step === item ? "step" : undefined}
                disabled={pending || (item === "Bill" && !visitedComplexity)} onClick={() => goTo(item)}>{item}</button>
            ))}
          </nav>
        </div>
      </header>
      <main id="main" className={styles.body} data-step={step}>
        {step === "Bill" ? (
          <Bill level={level} product={product} count={count} titleRef={titleRef}
            select={(option, id) => { setProduct(id); setNotice(""); if (option !== level) setCount(option.count); }}
            approve={approve} pending={pending} notice={notice} staticExport={staticExport} />
        ) : (
          <>
            <section aria-labelledby="bom-title">
              <h1 id="bom-title" ref={titleRef} tabIndex={-1}>{heading[step].title}</h1>
              <p className={styles.intro}>{heading[step].description}</p>
              {step === "Product" ? <ProductCards selected={product} select={setProduct} /> : (
                <>
                  <div className={styles.toolbar}>
                    <button type="button" className={styles.back} aria-label="Back to product" onClick={() => goTo("Product")}>←</button>
                    <button type="button" className={styles.info} aria-label="Forms included" onClick={() => formsDialog.current?.showModal()}>i</button>
                  </div>
                  <ComplexityCards count={count} level={level} product={product} setCount={setCount} />
                </>
              )}
            </section>
            <Summary step={step} level={level} product={product} count={count}
              next={() => goTo(step === "Product" ? "Complexity" : "Bill")} />
          </>
        )}
      </main>
      <BomDialog dialogRef={formsDialog} id="bom-forms-title" title="PABS - 1040 Returns Complexity Definition">
        <table className={styles.formsTable}>
          <thead><tr>
            <th scope="col">Particulars</th>
            <th scope="col">Simple<small>Basic – PL1</small></th>
            <th scope="col">Mid-Complex<small>Deluxe – PL2</small></th>
            <th scope="col">Complex<small>Premium PL3 &amp; PL4</small></th>
          </tr></thead>
          <tbody>
            {includedForms.map(([name, firstIncluded]) => <tr key={name}>
              <th scope="row">{name}</th>
              {[0, 1, 2].map(column => <td key={column}>
                {column >= firstIncluded && <span className={styles.check} aria-hidden="true" />}
                <span className="sr-only">{column >= firstIncluded ? "Included" : "Not included"}</span>
              </td>)}
            </tr>)}
          </tbody>
        </table>
      </BomDialog>
    </div>
  );
}

function PaymentResult({ sessionId, staticExport }: { sessionId: string; staticExport: boolean }) {
  const [result, setResult] = useState<{ totalCents: number } | { message: string } | null>(null);

  useEffect(() => {
    if (staticExport) return;
    const controller = new AbortController();

    async function verify() {
      try {
        const response = await fetch(checkoutEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "verify", sessionId }),
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(20000)]),
        });
        const data = await response.json();
        if (controller.signal.aborted) return;
        setResult(response.ok && data.paid === true && Number.isSafeInteger(data.totalCents)
          ? { totalCents: data.totalCents }
          : { message: typeof data.error === "string" ? data.error : "Stripe has not confirmed this test payment." });
      } catch {
        if (!controller.signal.aborted) setResult({ message: "Refresh to try verifying this payment again." });
      }
    }

    void verify();
    return () => controller.abort();
  }, [sessionId, staticExport]);

  const paid = result && "totalCents" in result;
  const unavailable = staticExport || (result && "message" in result);
  return (
    <div className={styles.demo}>
      <header className={styles.topbar}><div className={styles.topbarInner}><span className={styles.wordmark}>TaxVelocity</span></div></header>
      <main id="main" className={styles.result}>
        <section className={styles.invoice} aria-live="polite">
          <h1>{paid ? "Test payment complete" : unavailable ? "Payment could not be verified" : "Verifying test payment…"}</h1>
          {paid && <p className={styles.intro}>Stripe confirmed a sandbox payment of {price(result.totalCents / 100, true)} USD.</p>}
          {result && "message" in result && <p className={styles.intro}>{result.message}</p>}
          {staticExport && <p className={styles.intro}>Run the Next.js server to verify a Stripe test payment.</p>}
          <Link className={styles.resultLink} href="/smart-bom">Back to Smart BOM</Link>
        </section>
      </main>
    </div>
  );
}

export function SmartBomRoute({ staticExport }: { staticExport: boolean }) {
  const params = useSearchParams();
  const sessionId = params?.get("session_id");
  if (sessionId) return <PaymentResult key={sessionId} sessionId={sessionId} staticExport={staticExport} />;

  const cancelled = params?.get("checkout") === "cancelled";
  const product = params?.get("product");
  const count = Number(params?.get("count"));
  return <SmartBom staticExport={staticExport} cancelled={cancelled}
    initialProduct={cancelled && isProduct(product) ? product : undefined}
    initialCount={cancelled && validFormCount(count) ? count : undefined} />;
}

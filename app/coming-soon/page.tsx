import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Coming Soon | Tax Velocity",
  robots: { index: false },
};

export default function ComingSoonPage() {
  return (
    <main id="main" className="coming-soon centered">
      <div className="wrap coming-soon-content">
        <span className="coming-soon-mark" aria-hidden="true">
          <i /><i /><i />
        </span>
        <h1>Coming Soon</h1>
        <p>We’re getting this page ready. Check back soon.</p>
        <Link className="button" href="/">Back to Home</Link>
      </div>
    </main>
  );
}

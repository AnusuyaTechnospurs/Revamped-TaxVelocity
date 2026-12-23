import type { Metadata } from "next";
import { Suspense } from "react";
import { SmartBom, SmartBomRoute } from "./smart-bom";

export const metadata: Metadata = {
  title: "Smart BOM Demo | Tax Velocity",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function SmartBomPage() {
  const staticExport = process.env.STATIC_DEMO_BUILD === "true";
  return (
    <Suspense fallback={<SmartBom staticExport={staticExport} />}>
      <SmartBomRoute staticExport={staticExport} />
    </Suspense>
  );
}

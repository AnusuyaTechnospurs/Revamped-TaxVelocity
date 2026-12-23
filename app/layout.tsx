import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { brandLogoPath } from "@/components/BrandLogo";
import { footerGroups } from "@/data/site";

export const metadata: Metadata = {
  title: "Tax Velocity | AI-Powered Tax Preparation & Review",
  description: "See how Tax Velocity brings automated tax preparation and professional review into one connected workflow.",
  icons: { icon: { url: brandLogoPath, type: "image/svg+xml", sizes: "any" } },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/assets/fonts/inter-variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-css-tags -- Keep the source stylesheet and its relative asset URLs. */}
        <link rel="stylesheet" href="/css/styles.css" precedence="default" />
        {/* eslint-disable-next-line @next/next/no-css-tags -- Style the PDF revisions after the base stylesheet. */}
        <link rel="stylesheet" href="/css/revision.css" precedence="revision" />
      </head>
      {/* Extensions such as ColorZilla can add attributes to body before React hydrates. */}
      <body suppressHydrationWarning>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter groups={footerGroups} />
      </body>
    </html>
  );
}

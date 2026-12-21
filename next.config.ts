import type { NextConfig } from "next";
import { comingSoonPath, comingSoonSources } from "./data/navigation";

const config: NextConfig = process.env.STATIC_DEMO_BUILD === "true"
  ? {
      output: "export",
      trailingSlash: true,
      images: {
        unoptimized: true,
      },
    }
  : {
      async redirects() {
        return [
          { source: "/index.html", destination: "/", permanent: true },
          { source: "/Revamped-TaxVelocity", destination: "/", permanent: true },
          { source: "/Revamped-TaxVelocity/index.html", destination: "/", permanent: true },
          {
            source: "/payment-demo",
            has: [{ type: "query", key: "session_id", value: "cs_test_[A-Za-z0-9]{1,200}" }],
            destination: "/payment-demo/confirmation",
            permanent: false,
          },
          ...comingSoonSources.map(source => ({ source, destination: comingSoonPath, permanent: false }))
        ];
      },
    };

export default config;

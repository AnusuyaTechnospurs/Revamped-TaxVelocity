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
          ...comingSoonSources.map(source => ({ source, destination: comingSoonPath, permanent: false }))
        ];
      },
    };

export default config;

import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  {
    rules: {
      // The migration keeps the source's exact local image files and sizing.
      "@next/next/no-img-element": "off"
    }
  },
  globalIgnores([".next/**", "out/**", "next-env.d.ts"])
]);

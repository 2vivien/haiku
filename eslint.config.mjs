import { defineConfig } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
      "no-console": "error",
      "import/no-cycle": "error",
    },
  },
  {
    files: ["features/avatar-studio/components/**/*.tsx"],
    rules: {
      "max-lines": ["error", { max: 50, skipBlankLines: false, skipComments: false }],
    },
  },
  {
    files: ["app/**/page.tsx"],
    rules: {
      "max-lines": ["error", { max: 120, skipBlankLines: false, skipComments: false }],
    },
  },
]);

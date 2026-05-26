import js from "@eslint/js";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import prettierConfig from "eslint-config-prettier";

const eslintConfig = [
  js.configs.recommended,
  ...nextVitals,
  ...nextTypescript,
  prettierConfig,
  {
    ignores: [".next/**", "coverage/**", "next-env.d.ts", "out/**"],
  },
  {
    files: ["**/*.{ts,tsx}"],
    rules: {
      "@typescript-eslint/consistent-type-imports": [
        "warn",
        {
          prefer: "type-imports",
        },
      ],
      "@typescript-eslint/no-unused-vars": [
        "warn",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
        },
      ],
    },
  },
  {
    files: ["*.config.cjs"],
    languageOptions: {
      globals: {
        module: "readonly",
      },
    },
  },
];

export default eslintConfig;

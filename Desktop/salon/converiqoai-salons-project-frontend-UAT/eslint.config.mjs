import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  {
    ignores: [
      "**/chatbot.bundle.js",
      "**/public/chatbot.bundle.js",
      "**/src/app/(full-width-pages)/(auth)/demo/chatbot.bundle.js",
      ".next/**",
      "out/**",
      "dist/**",
      "node_modules/**",
      ".env*",
    ],
  },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  // Project-wide relaxed rules to keep lint non-blocking while cleanup is in progress.
  {
    files: ["**/*.ts", "**/*.tsx"],
    rules: {
      "no-console": ["warn", { allow: ["warn", "error"] }],
      "react/no-danger": "warn",
      "@typescript-eslint/no-unused-vars": "warn",
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/ban-ts-comment": "warn",
      "@next/next/no-assign-module-variable": "warn",
    },
  },
];

export default eslintConfig;

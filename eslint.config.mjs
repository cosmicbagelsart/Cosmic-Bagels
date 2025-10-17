import { FlatCompat } from "@eslint/eslintrc";
import eslintConfigPrettier from "eslint-config-prettier";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

export default [
  {
    ignores: ["node_modules", ".next", "out"],
  },
  ...compat.extends("next/core-web-vitals"),
  {
    settings: {
      next: {
        rootDir: ["./"],
      },
    },
  },
  eslintConfigPrettier,
];

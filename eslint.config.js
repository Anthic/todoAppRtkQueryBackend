import { defineConfig } from "eslint/config";
import globals from "globals";
import js from "@eslint/js";
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
export default defineConfig([
	{ files: ["**/*.js"], languageOptions: { globals: globals.browser } },
	{ files: ["**/*.js"], plugins: { js }, extends: ["js/recommended"] },
]);
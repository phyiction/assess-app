import js from '@eslint/js';
import globals from 'globals';
import eslintReact from '@eslint-react/eslint-plugin';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  // Ignore all root items except the src directory (or any nested src directories)
  globalIgnores(['*', '!src/', '!**/src/']),
  {
    files: ['**/src/*.{js,mjs,cjs,jsx}'],
    plugins: { js },
    extends: ['js/recommended'],
    languageOptions: { globals: { ...globals.browser } },
  },
  eslintReact.configs.recommended,
]);

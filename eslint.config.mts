import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import pluginVue from "eslint-plugin-vue";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    ignores: ["**/*.js","src/components/uniapp-clock-calendar/components/uni-calendar/components/uni-calendar/uni-calendar.vue"], // 完全忽略所有 .js 文件
  },
  {
    files: ["**/*.{mjs,cjs,ts,mts,cts,vue}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: {
      globals: {
        ...globals.browser,
        wx: "readonly",
        uni: "readonly",
        getCurrentPages: "readonly",
        requirePlugin: "readonly",
        NodeJS: true,
      },
    },
  },
  tseslint.configs.recommended,
  pluginVue.configs["flat/essential"],
  {
    files: ["**/*.vue"],
    languageOptions: {
      parserOptions: { parser: tseslint.parser },
    },
    rules: {
      "vue/multi-word-component-names": "off",
      "@typescript-eslint/no-unused-vars": [
        "error",
        { varsIgnorePattern: "onShareAppMessage|onShareTimeline" },
      ],
    },
  },
]);
import eslint from "@eslint/js";
import tseslint from "typescript-eslint";

const browserGlobals = Object.fromEntries([
  "window", "document", "navigator", "localStorage", "sessionStorage", "console",
  "fetch", "confirm", "matchMedia", "setTimeout", "clearTimeout", "requestAnimationFrame",
  "HTMLElement", "HTMLInputElement", "HTMLTextAreaElement", "HTMLSelectElement",
  "CSS", "URL", "Blob", "File", "FormData", "EventSource", "Event", "ResizeObserver"
].map((name) => [name, "readonly"]));

export default tseslint.config(
  { ignores: ["dist", "coverage", "eslint.config.js"] },
  {
    files: ["**/*.ts"],
    extends: [eslint.configs.recommended, ...tseslint.configs.recommendedTypeChecked],
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname }
    },
    rules: {
      "@typescript-eslint/consistent-type-imports": "error",
      "@typescript-eslint/no-confusing-void-expression": "off"
    }
  },
  {
    files: ["tools/image-studio/static/**/*.js"],
    extends: [eslint.configs.recommended],
    languageOptions: { globals: browserGlobals }
  }
);

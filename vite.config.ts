import { defineConfig } from "@vizejs/vite-plugin/vite-plus";

// content mappers は tsconfig.tsrs.json に分離している (Oxlint の type aware lint が読めないため)
// tsconfig.core.json は lib から DOM を外し、src/core が DOM に依存していないことを検査する
const typecheck = [
  "tsrs --fast --runExternalCode --noEmit -p tsconfig.tsrs.json",
  "tsrs --fast --noEmit -p tsconfig.core.json",
].join(" && ");

export default defineConfig({
  fmt: {},
  lint: {
    plugins: ["typescript", "unicorn", "oxc", "import", "promise"],
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    categories: {
      correctness: "error",
      suspicious: "error",
      perf: "error",
      pedantic: "error",
    },
    rules: {
      "vite-plus/prefer-vite-plus-imports": "error",
      eqeqeq: "error",
      curly: "error",
      "no-var": "error",
      "prefer-const": "error",
      "no-param-reassign": "error",
      "import/no-cycle": "error",
      "import/no-duplicates": "error",
      "import/no-unassigned-import": ["error", { allow: ["**/*.css"] }],
      "typescript/no-explicit-any": "error",
      "typescript/no-non-null-assertion": "error",
      "typescript/consistent-type-imports": "error",

      // type aware
      "typescript/no-floating-promises": "error",
      "typescript/no-misused-promises": "error",
      "typescript/await-thenable": "error",
      "typescript/switch-exhaustiveness-check": "error",
      "typescript/no-unnecessary-condition": "error",
      "typescript/no-unnecessary-type-assertion": "error",
      "typescript/strict-boolean-expressions": "error",
      "typescript/prefer-nullish-coalescing": "error",
      "typescript/prefer-readonly": "error",
    },
    // 層の境界 (docs/architecture.md を参照)
    overrides: [
      {
        files: ["src/core/**"],
        rules: {
          "no-restricted-imports": [
            "error",
            {
              patterns: [
                {
                  group: ["vue", "vue/*", "@vue/*", "node:*", "**/game/**", "**/ui/**"],
                  message: "src/core は Vue、Node.js、他の層に依存しない。",
                },
              ],
            },
          ],
        },
      },
      {
        files: ["src/ui/**"],
        rules: {
          "no-restricted-imports": [
            "error",
            {
              patterns: [
                {
                  group: ["**/core/**", "**/game/**"],
                  message: "src/ui はゲームを知らない汎用部品にする。",
                },
              ],
            },
          ],
        },
      },
    ],
    options: { typeAware: true, denyWarnings: true },
  },
  // コミット時はステージ分に限らず全ファイルを整形する (関数形式だとファイル名が渡されない)
  staged: { "*": () => "vp run fmt" },
  run: {
    tasks: {
      typecheck: { command: typecheck, cache: false },
      check: {
        command: `${typecheck} && vize-vp-task lint && vize-vp-task fmt:check`,
        cache: false,
      },
    },
  },
}).withVue({
  compiler: { vapor: true },
  linter: {
    preset: "opinionated",
    typeAware: true,
    strictReactivity: true,
    crossFile: true,
    reportUnusedDisableDirectives: true,
    maxWarnings: 0,
    categories: {
      correctness: "error",
      suspicious: "error",
      style: "error",
      perf: "error",
      a11y: "error",
      security: "error",
    },
  },
});

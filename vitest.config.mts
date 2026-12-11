import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Le raccourci « @/ » du projet (tsconfig.json) pointe vers src/
export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  test: { include: ["src/**/*.test.ts"] },
});

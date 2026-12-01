import { rmSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    {
      name: "exclude-local-reference-snapshot",
      apply: "build",
      closeBundle() {
        rmSync(resolve(process.cwd(), "dist", "reference.html"), { force: true });
      },
    },
  ],
});

import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";

// Builds a small Node bundle. scripts/prerender.mjs uses it to write the page HTML.
export default defineConfig({
    plugins: [pluginReact()],
    source: { entry: { ssr: "./src/ssr.tsx" } },
    output: {
        target: "node",
        distPath: { root: "node_modules/.cache/portfolio-ssr" },
    },
});

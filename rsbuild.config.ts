import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import { THEME_SCRIPT } from "./src/utils/theme";

export default defineConfig({
    plugins: [pluginReact()],
    source: {
        entry: {
            index: "./src/index.tsx",
            resume: "./src/resume.tsx",
        },
    },
    html: {
        title: ({ entryName }) =>
            entryName === "resume" ? "Resume - Nontaphat Noijai" : "Nontaphat Noijai - Software Engineer",
        meta: {
            description: "Portfolio and resume of Nontaphat Noijai, a software engineer in Thailand.",
            "color-scheme": "light dark",
        },
        // The resume is always black on white.
        tags: (tags, { entryName }) =>
            entryName === "resume" ? tags : [{ tag: "script", children: THEME_SCRIPT, head: true }, ...tags],
        favicon: "./src/assets/favicon.svg",
    },
    output: {
        // Relative paths, so the site also works under a sub path such as GitHub Pages.
        assetPrefix: "auto",
    },
});

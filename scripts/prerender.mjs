// Puts the page text and SEO tags into dist/*.html, so readers without JavaScript can see them.
import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { resolve } from "node:path";

const require = createRequire(import.meta.url);
const { pages, person } = require(resolve("node_modules/.cache/portfolio-ssr/ssr.js"));

const siteUrl = process.env.SITE_URL ? new URL(process.env.SITE_URL.replace(/\/*$/, "/")).href : "";
const escape = (text) => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

for (const page of pages) {
    const file = resolve("dist", page.file);
    const html = await readFile(file, "utf8");
    const emptyRoot = '<div id="root"></div>';
    if (!html.includes(emptyRoot)) throw new Error(`${page.file}: empty root not found. Run the full build again.`);

    const title = html.match(/<title>(.*?)<\/title>/)[1];
    const description = html.match(/<meta name="description" content="(.*?)"/)[1];
    const meta = { "og:type": page.type, "og:title": title, "og:description": description, "og:locale": "en_US" };
    if (siteUrl) {
        meta["og:url"] = siteUrl + page.path;
        meta["og:image"] = `${siteUrl}og.png`;
        meta["og:image:width"] = "1200";
        meta["og:image:height"] = "630";
    }

    const tags = Object.entries(meta).map(([key, value]) => `<meta property="${key}" content="${escape(value)}">`);
    tags.push('<meta name="twitter:card" content="summary_large_image">');
    if (siteUrl) tags.push(`<link rel="canonical" href="${escape(siteUrl + page.path)}">`);
    if (page.path === "") {
        const data = JSON.stringify(siteUrl ? { ...person, url: siteUrl } : person).replaceAll("<", "\\u003c");
        tags.push(`<script type="application/ld+json">${data}</script>`);
    }

    const markup = page.render();
    await writeFile(
        file,
        html
            .replace("<html>", page.path === "" ? '<html lang="en" data-theme="dark">' : '<html lang="en">')
            .replace("</head>", () => `${tags.join("")}</head>`)
            .replace(emptyRoot, () => `<div id="root">${markup}</div>`),
    );
}

await writeFile(
    resolve("dist/robots.txt"),
    `User-agent: *\nAllow: /\n${siteUrl ? `Sitemap: ${siteUrl}sitemap.xml\n` : ""}`,
);
if (siteUrl) {
    const urls = pages.map((page) => `<url><loc>${escape(siteUrl + page.path)}</loc></url>`).join("");
    await writeFile(
        resolve("dist/sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    );
} else {
    console.warn("SITE_URL is not set: skipped canonical, sitemap and preview image.");
}

import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { copyFile, mkdir, mkdtemp, readFile, rm, stat } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { extname, join, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = join(root, "dist");
const chrome = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const TIMEOUT_MS = 60_000;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml" };

async function readPrivateContact() {
    const file = join(root, ".env.local");
    if (!existsSync(file)) return "";
    const env = {};
    for (const line of (await readFile(file, "utf8")).split(/\r?\n/)) {
        const match = line.match(/^\s*(RESUME_PHONE|RESUME_LINE)\s*=\s*(.*?)\s*$/);
        if (match) env[match[1]] = match[2].replace(/^(["'])(.*)\1$/, "$2");
    }
    const params = [
        ["phone", env.RESUME_PHONE],
        ["line", env.RESUME_LINE],
    ].filter(([, value]) => value);
    return params.map(([key, value]) => `${key}=${encodeURIComponent(value)}`).join("&");
}

function serve() {
    const server = createServer(async (request, response) => {
        const path = join(dist, new URL(request.url, "http://localhost").pathname);
        try {
            if (!path.startsWith(dist + sep)) throw new Error("outside dist");
            const body = await readFile(path);
            response.writeHead(200, { "content-type": TYPES[extname(path)] ?? "application/octet-stream" });
            response.end(body);
        } catch {
            response.writeHead(404).end();
        }
    });
    return new Promise((resolve, reject) => {
        server.once("error", reject);
        server.listen(0, "127.0.0.1", () => resolve(server));
    });
}

async function print(url, output, profile) {
    const child = spawn(
        chrome,
        [
            "--headless=new",
            "--disable-gpu",
            "--no-first-run",
            "--no-default-browser-check",
            `--user-data-dir=${profile}`,
            "--no-pdf-header-footer",
            "--virtual-time-budget=5000",
            `--print-to-pdf=${output}`,
            url,
        ],
        // Its own process group, so helper processes can be stopped with it.
        { stdio: "ignore", detached: true },
    );
    const stop = () => {
        try {
            process.kill(-child.pid, "SIGKILL");
        } catch {
            // Already gone.
        }
    };
    let timer;
    try {
        await new Promise((resolve, reject) => {
            timer = setTimeout(() => reject(new Error("Chrome timed out")), TIMEOUT_MS);
            child.once("error", reject);
            child.once("exit", (code) => (code === 0 ? resolve() : reject(new Error(`Chrome failed (${code})`))));
        });
    } finally {
        clearTimeout(timer);
        if (child.pid) stop();
    }
    const size = await stat(output).then(
        (info) => info.size,
        () => 0,
    );
    if (!size) throw new Error("The PDF is empty");
}

async function main() {
    if (!existsSync(join(dist, "resume.html"))) {
        throw new Error("dist/resume.html is missing. Run `yarn build` first.");
    }
    const hash = await readPrivateContact();
    const temp = await mkdtemp(join(tmpdir(), "resume-pdf-"));
    let server;
    try {
        server = await serve();
        const url = `http://127.0.0.1:${server.address().port}/resume.html`;
        const publicPdf = join(temp, "resume.pdf");
        await print(url, publicPdf, join(temp, "public-profile"));
        await mkdir(join(root, "public"), { recursive: true });
        await copyFile(publicPdf, join(root, "public", "resume.pdf"));
        await copyFile(publicPdf, join(dist, "resume.pdf"));
        console.log("Wrote public/resume.pdf and dist/resume.pdf");

        if (hash) {
            const fullPdf = join(temp, "resume-full.pdf");
            await print(`${url}#${hash}`, fullPdf, join(temp, "private-profile"));
            await mkdir(join(root, "private"), { recursive: true });
            await copyFile(fullPdf, join(root, "private", "resume-full.pdf"));
            console.log("Wrote private/resume-full.pdf");
        }
    } finally {
        server?.close();
        server?.closeAllConnections();
        await rm(temp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
    }
}

main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
});

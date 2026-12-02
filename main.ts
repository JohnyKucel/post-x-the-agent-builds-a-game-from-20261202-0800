import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(root, "POST.json");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function fail(message) {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

if (!existsSync(sourcePath)) {
  fail(`POST.json not found at ${sourcePath}`);
}

let doc;
try {
  doc = JSON.parse(new TextDecoder().decode(readFileSync(sourcePath)));
} catch (error) {
  fail(`POST.json is not valid JSON: ${error.message}`);
}

if (doc === null || typeof doc !== "object" || Array.isArray(doc)) {
  fail("POST.json must be an object like {\"url\": \"https://x.com/<handle>/status/<id>\"}");
}

const url = typeof doc.url === "string" ? doc.url.trim() : "";
if (url === "") {
  fail("POST.json has no url string");
}

let parsed;
try {
  parsed = new URL(url);
} catch {
  fail(`url is not a valid URL: ${url}`);
}

if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
  fail(`url must use https: ${url}`);
}

const host = parsed.hostname.toLowerCase();
const allowedHosts = new Set([
  "x.com",
  "www.x.com",
  "mobile.x.com",
  "twitter.com",
  "www.twitter.com",
  "mobile.twitter.com",
]);
if (!allowedHosts.has(host)) {
  fail(`url host must be x.com or twitter.com, got ${host}: ${url}`);
}

const parts = parsed.pathname.split("/").filter((part) => part !== "");
let statusId = "";
if (parts.length === 3 && parts[1] === "status" && /^[A-Za-z0-9_]{1,15}$/.test(parts[0])) {
  statusId = parts[2];
} else if (parts.length === 4 && parts[0] === "i" && parts[1] === "web" && parts[2] === "status") {
  statusId = parts[3];
} else {
  fail(`url path must be /<handle>/status/<id>: ${url}`);
}

if (!/^[0-9]+$/.test(statusId)) {
  fail(`status id must be digits only: ${url}`);
}
if (/^0+$/.test(statusId)) {
  fail(`status id looks like a placeholder (all zeros): ${url}`);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, "POST.json"));

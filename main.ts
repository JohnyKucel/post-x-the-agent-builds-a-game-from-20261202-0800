import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(root, "POST.json");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const bytes = readFileSync(sourcePath);
JSON.parse(new TextDecoder().decode(bytes));

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, "POST.json"));

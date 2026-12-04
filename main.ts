// WORLD NEWS — 4 December 2026 front page.
// Writes the entry image to the output directory and verifies it.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1048576;
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const source = join(here, "entry.png");
const target = join(outDir, "entry.png");

if (!existsSync(source)) {
  throw new Error("entry.png is missing from the repository");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

if (!existsSync(target)) {
  throw new Error("entry.png was not written to " + outDir);
}
const bytes = statSync(target).size;
if (bytes > MAX_BYTES) {
  throw new Error("entry.png is " + bytes + " bytes, over the 1 MiB limit");
}
console.log("Wrote entry.png (" + bytes + " bytes) to " + outDir);

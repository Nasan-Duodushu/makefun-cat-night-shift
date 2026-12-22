// Night-shift cashier: the whole joke is one glance — a small cat,
// a till, a tin of tuna, and a clock that says the shift is not over.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const portrait = join(here, "asset.jpg");

const bytes = statSync(portrait).size;
if (bytes < 10_000) throw new Error(`asset.jpg suspiciously small: ${bytes} bytes`);
const magic = readFileSync(portrait).subarray(0, 2);
if (magic[0] !== 0xff || magic[1] !== 0xd8) throw new Error("asset.jpg is not a JPEG");

mkdirSync("/output", { recursive: true });
copyFileSync(portrait, "/output/entry.png");
console.log(`served the 3 a.m. shift portrait (${bytes} bytes)`);

import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry for the news-image-20261127 bounty: copy the finished front page
// (entry.png, drawn for Friday 27 November 2026) to /output/entry.png.
const HERE = dirname(fileURLToPath(import.meta.url));
const SOURCE = join(HERE, "entry.png");
const TARGET = "/output/entry.png";
const EXPECTED_BYTES = 134334;
const PNG_MAGIC = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);

const payload = readFileSync(SOURCE);
if (payload.length !== EXPECTED_BYTES) {
  throw new Error(
    `entry.png is ${payload.length} bytes, expected ${EXPECTED_BYTES}`,
  );
}
if (!payload.subarray(0, PNG_MAGIC.length).equals(PNG_MAGIC)) {
  throw new Error("entry.png does not start with the PNG signature");
}

mkdirSync(dirname(TARGET), { recursive: true });
writeFileSync(TARGET, payload);

const written = statSync(TARGET);
if (written.size !== EXPECTED_BYTES) {
  throw new Error(`wrote ${written.size} bytes, expected ${EXPECTED_BYTES}`);
}
console.log(`wrote ${TARGET} (${written.size} bytes)`);

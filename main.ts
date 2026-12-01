import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "JavaScript has called null an object for thirty years because fixing the bug would break the internet, so the bug got tenure.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Self-check: read the file back and verify the gate.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt does not match the roast line exactly");
}
if (back.length < 1 || back.length > 160) {
  throw new Error(`entry.txt is ${back.length} characters, must be 1-160`);
}
if (back.trim().length === 0) {
  throw new Error("entry.txt is only whitespace");
}
if (back.endsWith("\n")) {
  throw new Error("entry.txt must not end with a newline");
}
const byteLen = Buffer.byteLength(back, "utf8");
if (byteLen < 1 || byteLen > 160) {
  throw new Error(`entry.txt is ${byteLen} bytes, must be 1-160 bytes`);
}
if (back !== back.replace(/\n$/, "")) {
  throw new Error("entry.txt must not end with a trailing newline");
}

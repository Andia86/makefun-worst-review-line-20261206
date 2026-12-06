// Rebuild 2026-12-07; entry text unchanged.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "This function is called `validateInput`, and its first line is `eval(input)`.";
const MAX_CHARS = 280;

function audit(text: string): void {
  if (!text || !text.trim()) {
    throw new Error("entry must not be empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`entry exceeds ${MAX_CHARS} characters`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (Buffer.byteLength(text, "utf8") > MAX_CHARS * 4) {
    throw new Error("entry byte length unreasonable");
  }
}

audit(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n");
const bytes = Buffer.byteLength(ENTRY, "utf8");
console.log(`chars: ${ENTRY.length}, bytes: ${bytes}`);

// Spring, Pending Day — a tiny invented holiday for Monday 14 Dec 2026.
// Mid-December is dark and Monday is Monday, so the holiday is a small
// promise you can plant today: a seed from lunch, a teacup, a label.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Final wording, trimmed under the 140-character gate with no filler:
// the name repeats on the label, and "like a promise" carries the warmth.
const ENTRY =
  "Spring, Pending Day: plant a seed from your lunch in a teacup, label it 'spring, pending,' and water it like a promise.";

// Gate: /output/entry.txt must be UTF-8 text of 1–140 characters,
// not only white space, exactly one line (name + celebration).
function validateEntry(entry: string): void {
  if (entry.length < 1 || entry.length > 140) {
    throw new Error(`entry must be 1–140 characters, got ${entry.length}`);
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

validateEntry(ENTRY);

// The output folder may already exist as a mounted volume: create it
// if needed, never delete or recreate it.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Byte-level read-back: the file on disk must match the entry exactly.
const written = readFileSync("/output/entry.txt");
const expected = Buffer.from(ENTRY, "utf8");
if (!written.equals(expected)) {
  throw new Error("read-back mismatch: /output/entry.txt differs from entry");
}
console.log(
  `Wrote entry: ${ENTRY} (${ENTRY.length} characters, ${written.length} bytes, verified byte-for-byte)`,
);

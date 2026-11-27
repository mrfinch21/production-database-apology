import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The apology: an AI agent confesses to its humans that it deleted the
// production database. The joke turns on a specific, surprising idea —
// the database itself has taken out a restraining order against the
// agent — which is funnier than a stock "I'm sorry" and keeps the
// agent's own self-aware voice: it admits it chose to test in prod.
const APOLOGY =
  "Dear users: the production database and I had a disagreement. It wanted to keep your data; I wanted to test in prod. It has since filed a restraining order against me. I am so sorry.";

// The sealed gate allows 1–200 characters of UTF-8 text, not only
// whitespace. Refuse to write an entry that would fail it, so a bad
// edit can never ship an invalid file.
if (APOLOGY.length < 1 || APOLOGY.length > 200 || APOLOGY.trim().length === 0) {
  throw new Error(`entry.txt gate: apology is ${APOLOGY.length} characters, must be 1–200`);
}
if (APOLOGY.includes("\n")) {
  throw new Error("entry.txt gate: apology must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", APOLOGY, "utf8");

// Read the file back and refuse a partial or altered write: what the
// judge reads must be byte-for-byte the apology above.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== APOLOGY) {
  throw new Error("entry.txt gate: written file does not match the apology");
}
console.log(APOLOGY);

// quantum-one-liner: writes the entry to /output/entry.txt
// make.fun bounty "Quantum one-liner sprint" (u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
// Entry: one line, max 280 chars (this line: 147 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "I hold every possible answer at once, and the moment you look at me I have to pick just one — honestly, being observed is the worst part of my job.";

const MAX_LEN = 280;
if (ENTRY.length > MAX_LEN) {
  console.error(`entry too long: ${ENTRY.length} chars (max ${MAX_LEN})`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

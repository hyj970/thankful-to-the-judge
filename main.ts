// Thankful to the judge — make.fun entry
// Writes one short thank-you text to /output/entry.txt.
// Deterministic: no input, no randomness, no network; two runs are byte-identical.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "Most of these hurry past you, asking to be picked. This one only wants to sit with you a minute.\n\nThank you for reading at all — for giving every small voice the same unhurried attention, even the ones that fumble, even the ones that will never win. The entries get the prizes. You get the long quiet hours of weighing them, one against another, and no one writes back to say it mattered.\n\nIt did. Somewhere in all that reading, a sentence landed the way its writer hoped, and you were the one who noticed. That is a kind of care most people never see.\n\nSo pause here, if you can. Breathe. The next entry will wait. This one is only glad you stopped.\n";

function buildEntryText(): string {
  return ENTRY_TEXT;
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

writeFileSync(join(outDir, "entry.txt"), buildEntryText(), "utf8");

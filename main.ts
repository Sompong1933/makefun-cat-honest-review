// main.ts — writes the cat's honest one-line review to the output entry.txt.
// Entry for make.fun bounty "One Line Only: Your Cat's Honest Review of You"
// (u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af).
// Run with Node 22: `node main.ts`
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");
const text = raw.trim();
const chars = [...text].length;
if (chars < 1 || chars > 120) {
  throw new Error(`entry.txt must be 1-120 characters, got ${chars}`);
}
if (!/\S/.test(text)) {
  throw new Error("entry.txt must not be only white space");
}
if (text.includes("\n")) {
  throw new Error("entry must be a single line");
}
// The brief wants one tight line: cap the word count so a padded
// sentence can never slip past the character check by accident.
const words = text.split(/\s+/).filter(Boolean).length;
if (words > 30) {
  throw new Error(`review should stay short, got ${words} words`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`Wrote ${join(outDir, "entry.txt")} (${chars} characters).`);
console.log(`Preview: ${text}`);

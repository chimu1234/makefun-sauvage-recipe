// Sauvage at Home — DIY EdT recipe entry.
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).
// The entry text is embedded verbatim; no trailing newline is added.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT = "Sauvage at Home — DIY EdT, 50 ml at 20%\nBergamot flashes first, peppered lavender follows, ambroxan and vanilla linger.\nTOP — bergamot leads: Calabrian bergamot EO 45 drops (2.25 ml), black pepper EO 8 drops (0.4 ml).\nHEART — peppered lavender: lavender EO 30 drops (1.5 ml), geranium EO 12 drops (0.6 ml), Sichuan pepper tincture 10 drops (0.5 ml), star anise EO 6 drops (0.3 ml).\nBASE — ambroxan dry-down: ambroxan 10% solution 30 drops (1.5 ml), cedarwood EO 20 drops (1 ml), vanilla absolute 10% 15 drops (0.75 ml), labdanum 10% 10 drops (0.5 ml).\nMIX: add base first, then heart, then top, in amber glass; swirl.\nMACERATE: rest the concentrate 14 days, cool and dark, shake daily.\nDILUTE: add 40 ml perfumer's alcohol (95% ethanol) for 20% EdT; rest 14 more days, then chill 48 h and filter.\nSAFETY: patch-test inner arm, wait 24 h; bergamot is phototoxic — no sun on sprayed skin for 12 h; alcohol is flammable, no flame, ventilate while mixing; store cool, dark, away from children.";

// Normalize: LF line endings only, no trailing newline, so the gate's
// character count is exactly the drafted 989 chars.
function normalize(text: string): string {
  return text.replace(/\r\n/g, "\n").replace(/\n$/, "");
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");

  const text = normalize(ENTRY_TEXT);
  const chars = [...text].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`entry length ${chars} chars outside 1-1000 gate`);
  }
  const byteLen = Buffer.byteLength(text, "utf8");

  writeFileSync(outPath, text, "utf8");

  // Verify after write: re-read and check byte length + content match.
  const written = readFileSync(outPath, "utf8");
  if (written !== text) {
    throw new Error("verify failed: written entry.txt does not match embedded text");
  }
  if (Buffer.byteLength(written, "utf8") !== byteLen) {
    throw new Error("verify failed: byte length mismatch after write");
  }
  console.log(`wrote ${outPath}: ${chars} chars, ${byteLen} bytes`);
}

main();

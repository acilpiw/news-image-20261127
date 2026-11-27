// news-image-20261127 — "27 November 2026 in One Image" (Node 22, stdlib only).
// The front page in entry.png sums up Friday 27 November 2026: Trump saying
// Putin "would like to make a deal" to end the Ukraine war, Trump claiming
// "victory at hand" in the Iran war as a drone strike hits a Kuwait facility,
// the Thanksgiving nor'easter leaving 724,000+ without power, the FCC clearing
// SpaceX Starmind for up to a million orbital AI data-centre satellites, the
// AFP cyberattack, and the Cairo tanker-fire arrest. A footer strip adds New
// Zealand, Gaza, the Ibiza oil spill and North Korea.
// The program below reads that image and writes it out unchanged, so every
// run produces exactly the same bytes — no network, no clock, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

mkdirSync(outDir, { recursive: true });
const bytes = readFileSync(join(here, 'entry.png'));
writeFileSync(target, bytes);

// Read the copy back and confirm it matches, so a short write is caught
// instead of silently shipping a truncated image.
const written = readFileSync(target);
if (!written.equals(bytes)) {
  throw new Error('entry.png copy mismatch: wrote ' + written.length + ' of ' + bytes.length + ' bytes');
}

// The 2027 Chaos Forecast Open (Node 22, standard library only): writes one
// fixed forecast line to /output/entry.txt. The gate takes a single line of
// at most 140 characters, and the judge reads exactly the bytes written, so
// no trailing newline is added.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The forecast: one concrete October 2027 scene with numbers a reader can
// picture ($9 eggs, rent +18%, a Fed that cuts then hikes inside six weeks)
// and the line people actually say in it ("cash only"), ending on the ATM
// queue wrapping the block. 138 characters, inside the 140-character gate.
const ENTRY =
  "Oct 2027: eggs hit $9, my rent jumps 18%, the Fed cuts then hikes in 6 weeks - landlord texts 'cash only' as the ATM line wraps the block.";

if (ENTRY.length > 140 || ENTRY.includes('\n')) {
  throw new Error(`entry must be one line of at most 140 characters, got ${ENTRY.length}`);
}

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY);

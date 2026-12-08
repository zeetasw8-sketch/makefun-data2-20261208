// data2 entry, one sentence about naming things badly.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const line = 'I renamed everything to data2 because naming things is hard, and now the codebase finally agrees with me: nobody knows what anything is.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line + '\n');

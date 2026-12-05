import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(
  `${out}/entry.txt`,
  "Old flames return next week: an unrevoked 2022 approval inspects Friday's $3 leftover and leaves out of pity."
);

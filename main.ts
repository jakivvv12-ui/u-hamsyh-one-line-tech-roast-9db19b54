import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const text = "My AI assistant calls it 'hallucination' when I do it, but 'confident synthesis' when it ships to prod.";

if (text.length < 1 || text.length > 160) {
  throw new Error(`entry.txt length ${text.length} outside 1-160`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, text, 'utf8');

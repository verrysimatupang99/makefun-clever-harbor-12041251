import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const review = "One star. My human left the video call 'to feed the cat,' then ate my tuna sandwich. The cat remains unfed.";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outputFile = join(outputDirectory, 'entry.txt');

if (review.length > 130) {
  throw new Error(`entry is ${review.length} characters; the gate allows at most 130`);
}

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(outputFile, review, { encoding: 'utf8' });

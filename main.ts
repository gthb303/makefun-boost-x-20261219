// Entry program for the 2026-12-19 make.fun Boost X bounty.
// POSTS.json holds the entered X post addresses; this program copies
// it to the output directory and exits 0. Node standard library only.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
const postsPath = join(botDir, 'POSTS.json');
copyFileSync(postsPath, join(outputDir, 'POSTS.json'));
console.log(`POSTS.json copied from ${postsPath} to ${outputDir}`);

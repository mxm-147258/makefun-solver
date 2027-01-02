// Boost X entry program: publish the four quote-post addresses.
// The house reads POSTS.json from the output directory and scores
// the engagement those posts gain after this entry is submitted.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const raw = readFileSync(join(botDir, 'POSTS.json'), 'utf8');
const parsed = JSON.parse(raw);
const posts: unknown = parsed.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error('POSTS.json must list between one and four posts');
}
const seen = new Set<string>();
for (const post of posts) {
  if (typeof post !== 'string' || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post)) {
    throw new Error(`not an X post address: ${String(post)}`);
  }
  if (seen.has(post)) throw new Error(`duplicate post address: ${post}`);
  seen.add(post);
}
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POSTS.json'), JSON.stringify({ posts }, null, 2) + '\n');
console.log(`listed ${posts.length} quote posts for scoring`);

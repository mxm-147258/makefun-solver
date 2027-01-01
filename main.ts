// Four quote posts carry this entry; the program's whole job is to hand
// their addresses over exactly as POSTS.json lists them.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const repoRoot = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const postsFile = join(repoRoot, 'POSTS.json');
const listing = JSON.parse(readFileSync(postsFile, 'utf8'));
if (!Array.isArray(listing.posts) || listing.posts.length > 4) {
  throw new Error('expected between one and four post addresses');
}
mkdirSync(outDir, { recursive: true });
copyFileSync(postsFile, join(outDir, 'POSTS.json'));

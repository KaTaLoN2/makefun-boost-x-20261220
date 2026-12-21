// 20 Dec 2026 round of make.fun's Boost X bounty.
// Validates the quote list and emits a stable summary.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.env.MAKEFUN_BOT_DIR ?? '.';
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function fail(msg: string): never {
  console.error(msg);
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(join(root, 'POSTS.json'), 'utf8'));
} catch {
  fail('POSTS.json is not valid JSON');
}

const list = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(list) || list.length === 0 || list.length > 4) {
  fail('need between one and four posts');
}

const pattern = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/([0-9]{10,})$/;
const seen = new Set<string>();
let handle = '';
const clean: string[] = [];

for (const item of list) {
  if (typeof item !== 'string') fail('posts must be strings');
  const url = item.trim();
  const m = pattern.exec(url);
  if (!m) fail(`not an X post url: ${url}`);
  const who = m[1].toLowerCase();
  if (handle && who !== handle) fail('mixed authors');
  handle = who;
  if (seen.has(m[2])) fail(`duplicate post ${m[2]}`);
  seen.add(m[2]);
  clean.push(url);
}

if (handle === 'makefunai') fail('the pool account cannot enter');

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'POSTS.json'), JSON.stringify({ posts: clean }, null, 2) + '\n');
writeFileSync(
  join(out, 'summary.json'),
  JSON.stringify({ bounty: 'boost-x-daily-20261220-2000', handle, total: clean.length, posts: clean }, null, 2) + '\n',
);
console.log(`ok: ${clean.length} quote(s) from @${handle} for boost-x-daily-20261220-2000`);

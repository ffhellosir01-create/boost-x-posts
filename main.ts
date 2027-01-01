// boost-x-posts — entry for the make.fun bounty
// "Boost make.fun's newest posts on X" (boost-x-daily-20261231-2000).
//
// The entry itself is the four public quote posts on X named in
// POSTS.json, each quoting a different @makefunai post, carrying
// make.fun, @makefunai and the play code makefun-panda-stork-duck,
// with a like from @hi_hi_makefun on each quoted post. This program
// (Node 22, standard library only, no network) validates that list —
// 1 to 4 unique post addresses, all from the one account — and copies
// POSTS.json byte for byte to the output directory, exiting 0.
//
// Run locally:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const postsPath = join(botDir, "POSTS.json");
const data: unknown = JSON.parse(readFileSync(postsPath, "utf8"));
const posts =
  typeof data === "object" && data !== null && "posts" in data
    ? (data as { posts: unknown }).posts
    : undefined;

if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must name 1 to 4 posts under \"posts\"");
}

const seen = new Set<string>();
let handle: string | undefined;
for (const post of posts) {
  const match =
    typeof post === "string"
      ? /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d+)$/.exec(post)
      : null;
  if (!match) {
    throw new Error(`not an X post address: ${String(post)}`);
  }
  if (seen.has(post as string)) {
    throw new Error(`duplicate post: ${post as string}`);
  }
  seen.add(post as string);
  handle ??= match[1];
  if (match[1] !== handle) {
    throw new Error(`posts must come from one X account, saw @${handle} and @${match[1]}`);
  }
}

mkdirSync(outDir, { recursive: true });
copyFileSync(postsPath, join(outDir, "POSTS.json"));
console.log(
  `boost-x-posts: ${posts.length} posts by @${handle} validated, POSTS.json copied to ${outDir}`,
);

// Prebuild step for the Vercel preview deployment.
//
// The GitHub repo cannot hold the 43 MB of video/image media as binary, so:
//  1. Images and the small Discipline reel travel in the repo as base64
//     text files (public/media/*.b64). They are decoded here and the
//     .b64 files are removed so they never ship in dist/.
//  2. The ten large videos are fetched from the owner's public Google
//     Drive links listed in media-manifest.json. The source projects.json
//     is never rewritten; the videos land at the same /media/ paths the
//     site already references.
//
// Runs automatically before `vite build` via the `prebuild` npm script.
// Exits non-zero on any failure so a bad deploy fails loudly instead of
// shipping a site with missing media.

import { readFileSync, writeFileSync, readdirSync, rmSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const mediaDir = join(root, 'public', 'media');
mkdirSync(mediaDir, { recursive: true });

function isMp4(buf) {
  return buf.length > 12 && buf.subarray(4, 8).toString('latin1') === 'ftyp';
}

// 1. Decode base64 media bundled in the repo.
for (const f of readdirSync(mediaDir)) {
  if (!f.endsWith('.b64')) continue;
  const outPath = join(mediaDir, f.slice(0, -4));
  writeFileSync(outPath, Buffer.from(readFileSync(join(mediaDir, f), 'utf8'), 'base64'));
  rmSync(join(mediaDir, f));
  console.log(`[fetch-media] decoded ${f.slice(0, -4)}`);
}

// 2. Download the large videos from public Google Drive links.
const manifest = JSON.parse(readFileSync(join(root, 'media-manifest.json'), 'utf8'));
for (const [filename, fileId] of Object.entries(manifest.videos)) {
  const dest = join(mediaDir, filename);
  if (existsSync(dest)) {
    const existing = readFileSync(dest);
    if (existing.length > 1_000_000 && isMp4(existing)) {
      console.log(`[fetch-media] already present ${filename}`);
      continue;
    }
    console.log(`[fetch-media] re-downloading incomplete ${filename}`);
  }
  const url = `https://drive.google.com/uc?export=download&id=${fileId}`;
  console.log(`[fetch-media] downloading ${filename} ...`);
  const res = await fetch(url, { redirect: 'follow' });
  if (!res.ok) throw new Error(`download failed for ${filename}: HTTP ${res.status}`);
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('video/')) {
    throw new Error(`unexpected content-type for ${filename}: ${contentType}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 1_000_000 || !isMp4(buf)) {
    throw new Error(`downloaded file is not a valid mp4: ${filename} (${buf.length} bytes)`);
  }
  writeFileSync(dest, buf);
  console.log(`[fetch-media] downloaded ${filename} (${buf.length} bytes)`);
}

console.log('[fetch-media] media ready');

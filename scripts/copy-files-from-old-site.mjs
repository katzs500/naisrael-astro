#!/usr/bin/env node
// Copies the images, PDFs and other files the site uses from the old
// WordPress site into public/, at the same addresses (/wp-content/uploads/…),
// so every link keeps working after the switch.
//
//   npm run copy-files     → images, PDFs, presentations (~120 MB)
//   npm run copy-audio     → also the 366 daily-reading MP3s in /jft/ (~1.8 GB)
//
// Run it once, BEFORE the old site is switched off. Files already copied are
// skipped, so it is safe to run again.
// (Alternative: copy the folders wp-content/uploads and jft from your hosting
// file manager / FTP straight into public/.)

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = path.join(ROOT, 'public');
const OLD_SITE = (process.env.OLD_SITE || 'https://www.naisrael.org.il').replace(/\/$/, '');
const withAudio = process.argv.includes('--audio');

async function walk(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true }).catch(() => [])) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (/\.(md|astro|ts|js|csv)$/.test(e.name)) out.push(p);
  }
  return out;
}

// 1. The list exported from the old site + anything referenced in the code now.
const list = new Set(JSON.parse(await fs.readFile(path.join(ROOT, 'src/data/old-site-files.json'), 'utf8')));
for (const file of await walk(path.join(ROOT, 'src'))) {
  const text = await fs.readFile(file, 'utf8');
  for (const m of text.matchAll(/\/wp-content\/uploads\/[^\s"'()<>|]+?\.[a-z0-9]{2,5}(?=[\s"'()<>|]|$)/gi)) {
    let p = m[0];
    try { p = decodeURIComponent(p); } catch {}
    list.add(p);
  }
}

// 2. Daily reading audio (optional, big).
if (withAudio) {
  const days = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  days.forEach((n, m) => {
    for (let d = 1; d <= n; d++) list.add(`/jft/${String(m + 1).padStart(2, '0')}_${String(d).padStart(2, '0')}.mp3`);
  });
}

const files = [...list].sort();
let copied = 0, skipped = 0;
const failed = [];

async function copy(p) {
  const dest = path.join(PUBLIC, ...p.split('/').filter(Boolean));
  if (!dest.startsWith(PUBLIC + path.sep)) return; // never write outside public/
  try { await fs.access(dest); skipped++; return; } catch {}
  try {
    const res = await fetch(OLD_SITE + encodeURI(p), { headers: { 'User-Agent': 'naisrael-site-migration' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await fs.mkdir(path.dirname(dest), { recursive: true });
    await fs.writeFile(dest, Buffer.from(await res.arrayBuffer()));
    copied++;
    process.stdout.write(`\r${copied} copied, ${skipped} already there… `);
  } catch (e) {
    failed.push(`${p}  (${e.message})`);
  }
}

console.log(`Copying ${files.length} files from ${OLD_SITE} into public/ …`);
const queue = [...files];
await Promise.all(Array.from({ length: 6 }, async () => { while (queue.length) await copy(queue.shift()); }));
console.log(`\nDone: ${copied} copied, ${skipped} were already there, ${failed.length} not found.`);
if (failed.length) {
  console.log('These files no longer exist on the old site either (their links were already broken):');
  failed.forEach((f) => console.log('  ' + f));
}

import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const html = readFileSync('index.html', 'utf8');
const manifest = JSON.parse(readFileSync('manifest.webmanifest', 'utf8'));
const sw = readFileSync('sw.js', 'utf8');
const version = readFileSync('VERSION', 'utf8').trim();

const ids = [...html.matchAll(/\\bid="([^"]+)"/g)].map(match => match[1]);
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
assert.deepEqual(duplicates, [], 'HTML contains duplicate IDs');

for (const id of ['home', 'guitar', 'practice', 'songs', 'stage', 'more', 'songGenre', 'genreFilter', 'stageSong']) {
  assert.ok(ids.includes(id), `Missing required element: ${id}`);
}

const scripts = [...html.matchAll(/<script>([\\s\\S]*?)<\\/script>/g)].map(match => match[1]);
assert.ok(scripts.length > 0, 'No inline application script found');
for (const source of scripts) {
  // Parse only; never execute application code in CI.
  new Function(source);
}

assert.equal(manifest.short_name, 'MusicHub', 'Unexpected PWA short name');
assert.ok(manifest.icons?.some(icon => icon.src === './assets/icon.svg'), 'PWA icon is missing');
assert.ok(sw.includes(`musichub-v${version.replaceAll('.', '')}-deepblue`), 'Service worker cache version does not match VERSION');

console.log(`MusicHub ${version}: app shell, required UI, JavaScript syntax and PWA metadata passed.`);

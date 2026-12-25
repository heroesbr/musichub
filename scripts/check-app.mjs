import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const html = readFileSync('index.html', 'utf8');
const reader = readFileSync('reader.js', 'utf8');
const importer = readFileSync('importer.js', 'utf8');
const manifest = JSON.parse(readFileSync('manifest.webmanifest', 'utf8'));
const sw = readFileSync('sw.js', 'utf8');
const packageJson = JSON.parse(readFileSync('package.json', 'utf8'));
const capacitor = JSON.parse(readFileSync('capacitor.config.json', 'utf8'));
const version = readFileSync('VERSION', 'utf8').trim();

const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
assert.deepEqual(duplicates, [], 'HTML contains duplicate IDs');

for (const id of ['home', 'guitar', 'practice', 'songs', 'stage', 'more', 'songGenre', 'genreFilter', 'stageSong', 'stageSetlist', 'stagePosition', 'songChart', 'chartReader', 'readerChart', 'importChartFiles', 'chartImportText', 'chartImportStatus']) {
  assert.ok(ids.includes(id), `Missing required element: ${id}`);
}

const scriptStart = html.indexOf('<script>');
const scriptEnd = html.indexOf('</script>', scriptStart);
assert.ok(scriptStart >= 0 && scriptEnd > scriptStart, 'No inline application script found');
new Function(html.slice(scriptStart + '<script>'.length, scriptEnd));
new Function(reader);
new Function(importer);
assert.ok(html.includes('src="./importer.js"'), 'Bulk chart importer script is not loaded');
assert.ok(html.includes('src="./reader.js"'), 'ChordPro reader script is not loaded');

assert.equal(manifest.short_name, 'MusicHub', 'Unexpected PWA short name');
assert.ok(manifest.icons?.some(icon => icon.src === './assets/icon.svg'), 'PWA icon is missing');
assert.ok(sw.includes(`musichub-v${version.replaceAll('.', '')}-deepblue`), 'Service worker cache version does not match VERSION');
assert.equal(packageJson.version, version, 'package.json version does not match VERSION');
assert.equal(capacitor.appId, 'com.heroesbr.musichub', 'Unexpected Android application ID');
assert.equal(capacitor.webDir, 'www', 'Unexpected Capacitor webDir');
assert.ok(packageJson.dependencies?.['@capacitor/android'], 'Capacitor Android dependency is missing');
assert.ok(html.includes(`version:'${version}'`), 'Backup version does not match VERSION');
assert.ok(html.includes('--bg:#000000') && html.includes('--cyan:#4778e8'), 'AMOLED/deep-blue theme tokens are missing');
const importerApi = new Function(importer + '; return { parseChartPayload, parsePlainChart };')();
const pastedJson = importerApi.parseChartPayload([{ title: 'Teste', artist: 'Artista', chart: '[C]Linha de teste' }], 'Texto colado');
assert.equal(pastedJson.length, 1, 'Pasted JSON array should be accepted');
assert.equal(pastedJson[0].chart, '[C]Linha de teste', 'ChordPro content should be preserved');

console.log(`MusicHub ${version}: app shell, JavaScript syntax, PWA metadata and Android build configuration passed.`);

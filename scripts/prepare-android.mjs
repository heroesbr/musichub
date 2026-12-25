import { mkdir, copyFile, cp } from 'node:fs/promises';

const webDir = 'www';
await mkdir(webDir, { recursive: true });
await mkdir(`${webDir}/assets`, { recursive: true });

for (const file of ['index.html', 'reader.js', 'importer.js', 'importer.js', 'manifest.webmanifest', 'sw.js']) {
  await copyFile(file, `${webDir}/${file}`);
}
await cp('assets', `${webDir}/assets`, { recursive: true, force: true });

console.log('Android web bundle prepared in ./www');

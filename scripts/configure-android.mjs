import { readFile, writeFile, readdir, unlink } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const version = '0.8.0';
const manifestPath = 'android/app/src/main/AndroidManifest.xml';
let manifest = await readFile(manifestPath, 'utf8');

const permissions = [
  'android.permission.RECORD_AUDIO',
  'android.permission.MODIFY_AUDIO_SETTINGS'
];
const permissionXml = permissions
  .filter(permission => !manifest.includes(permission))
  .map(permission => \`    <uses-permission android:name="\${permission}" />\`)
  .join('\n');

if (permissionXml) {
  const applicationTag = manifest.indexOf('<application');
  if (applicationTag < 0) throw new Error('AndroidManifest.xml has no application element');
  manifest = manifest.slice(0, applicationTag) + permissionXml + '\n' + manifest.slice(applicationTag);
}
if (!manifest.includes('android.hardware.microphone')) {
  const applicationTag = manifest.indexOf('<application');
  manifest = manifest.slice(0, applicationTag) +
    '    <uses-feature android:name="android.hardware.microphone" android:required="false" />\n' +
    manifest.slice(applicationTag);
}
await writeFile(manifestPath, manifest);

const gradlePath = 'android/app/build.gradle';
let gradle = await readFile(gradlePath, 'utf8');
if (!/versionCode\s+\d+/.test(gradle) || !/versionName\s+['"][^'"]+['"]/.test(gradle)) {
  throw new Error('Could not find Android versionCode/versionName in app/build.gradle');
}
gradle = gradle
  .replace(/versionCode\s+\d+/, 'versionCode 8')
  .replace(/versionName\s+['"][^'"]+['"]/, \`versionName "\${version}"\`);

const signing = [
  process.env.ANDROID_KEYSTORE_BASE64,
  process.env.ANDROID_KEYSTORE_PASSWORD,
  process.env.ANDROID_KEY_ALIAS,
  process.env.ANDROID_KEY_PASSWORD
];
const signingCount = signing.filter(Boolean).length;
if (signingCount !== 0 && signingCount !== signing.length) {
  throw new Error('Android signing secrets are incomplete. Configure all four ANDROID_* secrets or none.');
}
if (signingCount === signing.length) {
  if (!gradle.includes('signingConfigs')) {
    const block = \`
    signingConfigs {
        release {
            storeFile file("upload-key.jks")
            storePassword System.getenv("ANDROID_KEYSTORE_PASSWORD")
            keyAlias System.getenv("ANDROID_KEY_ALIAS")
            keyPassword System.getenv("ANDROID_KEY_PASSWORD")
        }
    }
\`;
    gradle = gradle.replace(/\s*buildTypes\s*\{/, block + '    buildTypes {');
  }
  const buildTypesIndex = gradle.indexOf('buildTypes');
  const releaseIndex = gradle.indexOf('release {', buildTypesIndex);
  if (buildTypesIndex < 0 || releaseIndex < 0) {
    throw new Error('Could not find buildTypes.release in app/build.gradle');
  }
  const insertAt = releaseIndex + 'release {'.length;
  if (!gradle.slice(insertAt, insertAt + 120).includes('signingConfig')) {
    gradle = gradle.slice(0, insertAt) + '\n            signingConfig signingConfigs.release' + gradle.slice(insertAt);
  }
}
await writeFile(gradlePath, gradle);

const iconSvg = await readFile('assets/icon.svg');
const resourceRoot = 'android/app/src/main/res';
const sizes = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 };
const folders = await readdir(resourceRoot);

for (const [density, size] of Object.entries(sizes)) {
  const folder = \`mipmap-\${density}\`;
  if (!folders.includes(folder)) continue;
  const target = path.join(resourceRoot, folder);
  for (const name of ['ic_launcher.png', 'ic_launcher_round.png']) {
    await sharp(iconSvg).resize(size, size).png().toFile(path.join(target, name));
  }
}

const adaptiveDir = path.join(resourceRoot, 'mipmap-anydpi-v26');
for (const name of ['ic_launcher.xml', 'ic_launcher_round.xml']) {
  try { await unlink(path.join(adaptiveDir, name)); } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}

console.log(\`Android manifest, microphone permissions, app icon and version \${version} configured. Signing: \${signingCount === 4 ? 'release' : 'debug'}.\`);

// Some Windows/WSL2 hosts report stale "offline" emulator-XXXX entries in
// `adb devices` even with no matching process. The Expo CLI's device
// enumeration treats any failure to query one of these as fatal, which
// breaks `expo start` entirely. This patches it to skip unreachable
// entries instead. Runs automatically after `npm install` (see
// package.json "postinstall") since node_modules is regenerated on
// every install.
const fs = require('fs');
const path = require('path');

const target = path.join(
  __dirname,
  '..',
  'node_modules',
  'expo',
  'node_modules',
  '@expo',
  'cli',
  'build',
  'src',
  'start',
  'platforms',
  'android',
  'adb.js'
);

if (!fs.existsSync(target)) {
  // Not using Android tooling in this install, nothing to patch.
  process.exit(0);
}

let contents = fs.readFileSync(target, 'utf8');

if (contents.includes('AETHEL_ARCANA_ADB_GHOST_PATCH')) {
  process.exit(0);
}

const before = `            name = await getAdbNameForDeviceIdAsync({
                pid
            }) ?? '';
        }`;

const after = `            // AETHEL_ARCANA_ADB_GHOST_PATCH
            try {
                name = await getAdbNameForDeviceIdAsync({
                    pid
                }) ?? '';
            } catch (e) {
                return null;
            }
        }`;

if (!contents.includes(before)) {
  console.warn('[patch-expo-adb] expected code not found, skipping (expo CLI version may have changed).');
  process.exit(0);
}

contents = contents.replace(before, after);
contents = contents.replace(
  'return Promise.all(devicePromises);',
  'return (await Promise.all(devicePromises)).filter(Boolean);'
);

fs.writeFileSync(target, contents);
console.log('[patch-expo-adb] applied ghost-device workaround to @expo/cli.');

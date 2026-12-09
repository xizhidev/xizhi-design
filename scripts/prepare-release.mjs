import { readFileSync, writeFileSync } from 'node:fs';

const manifest = JSON.parse(readFileSync('package.json', 'utf8'));
const changelog = readFileSync('CHANGELOG.md', 'utf8');
const pendingHeading = /^## 未发布[ \t]*$/m.exec(changelog);
if (!pendingHeading) throw new Error('CHANGELOG.md is missing the 未发布 section.');

const pendingStart = pendingHeading.index + pendingHeading[0].length;
const pending = changelog.slice(pendingStart);
const nextHeading = /^## /m.exec(pending);
const notes = pending.slice(0, nextHeading?.index ?? pending.length).trim();
if (!notes) process.exit(0);

const version = /^(\d+)\.(\d+)\.(\d+)$/.exec(manifest.version);
if (!version) throw new Error('Automatic patch releases require a stable package version.');
const [, major, minor, patch] = version;
manifest.version = `${major}.${minor}.${Number(patch) + 1}`;
if (new RegExp(`^## ${manifest.version.replaceAll('.', '\\.')}\\s*$`, 'm').test(changelog)) {
  throw new Error(`CHANGELOG.md already has a ${manifest.version} section.`);
}

writeFileSync('package.json', `${JSON.stringify(manifest, null, 2)}\n`);
writeFileSync(
  'CHANGELOG.md',
  `${changelog.slice(0, pendingStart)}\n\n## ${manifest.version}\n\n${notes}\n\n${pending.slice(nextHeading?.index ?? pending.length)}`,
);
console.log(manifest.version);

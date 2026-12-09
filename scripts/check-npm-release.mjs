import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const { name, version } = JSON.parse(readFileSync('package.json', 'utf8'));
const url = new URL(`https://registry.npmjs.org/${encodeURIComponent(name)}/${version}`);
url.searchParams.set('check', Date.now().toString());
const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
if (response.status === 404) {
  console.log('absent');
} else {
  if (!response.ok) throw new Error(`npm registry responded with HTTP ${response.status}.`);
  const { gitHead } = await response.json();
  const commit = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  if (gitHead !== commit) {
    throw new Error(`${name}@${version} already exists and belongs to a different commit (${gitHead}).`);
  }
  console.log('published');
}

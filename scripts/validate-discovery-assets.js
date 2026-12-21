import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const dist = join(process.cwd(), 'dist');
const llmsPath = join(dist, 'llms.txt');
const ardPath = join(dist, '.well-known', 'ard.json');

function fail(message) {
  console.error('Discovery asset validation failed: ' + message);
  process.exit(1);
}

if (!existsSync(llmsPath)) fail('dist/llms.txt is missing.');
if (!existsSync(ardPath)) fail('dist/.well-known/ard.json is missing.');

const llms = readFileSync(llmsPath, 'utf8');
if (!/^#\s+.+/m.test(llms)) fail('llms.txt must contain an H1 heading.');
if (!/^\s*-\s+\[[^\]]+\]\(https?:\/\/[^)]+\)/m.test(llms)) {
  fail('llms.txt must contain at least one Markdown hyperlink.');
}

let manifest;
try {
  manifest = JSON.parse(readFileSync(ardPath, 'utf8'));
} catch (error) {
  fail('ARD manifest is not valid JSON: ' + error.message);
}

if (!manifest || !Array.isArray(manifest.entries)) {
  fail('ARD manifest must contain an entries array.');
}

for (const [index, entry] of manifest.entries.entries()) {
  if (!entry || typeof entry !== 'object') fail('ARD entry ' + index + ' must be an object.');
  for (const field of ['identifier', 'displayName', 'type']) {
    if (typeof entry[field] !== 'string' || !entry[field].trim()) {
      fail('ARD entry ' + index + ' is missing required string field "' + field + '".');
    }
  }
  if (!/^urn:air:[a-z0-9.-]+:[a-z0-9-]+:[a-z0-9-]+$/.test(entry.identifier)) {
    fail('ARD entry ' + index + ' has an identifier that does not follow the expected URN pattern.');
  }
  const hasUrl = typeof entry.url === 'string' && entry.url.trim();
  const hasData = entry.data !== undefined && entry.data !== null;
  if (Boolean(hasUrl) === Boolean(hasData)) {
    fail('ARD entry ' + index + ' must contain exactly one of "url" or "data".');
  }
  if (hasUrl) {
    try { new URL(entry.url); } catch { fail('ARD entry ' + index + ' has an invalid URL.'); }
  }
  if (entry.representativeQueries !== undefined &&
      (!Array.isArray(entry.representativeQueries) ||
       entry.representativeQueries.some(query => typeof query !== 'string' || !query.trim()))) {
    fail('ARD entry ' + index + ' has an invalid representativeQueries value.');
  }
}

console.log('Discovery assets validated: llms.txt contains an H1 and Markdown links; ARD manifest is valid JSON with required entry fields.');

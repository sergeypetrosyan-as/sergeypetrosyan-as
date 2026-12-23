// Builds the English locale from content/base.json plus one fragment per mission (content/m1.json … m7.json).
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = resolve(root, '../../i18n/locales/cancer-cure-3d/en.json');
const data = JSON.parse(readFileSync(resolve(root, 'content/base.json'), 'utf8'));
for (const id of ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7']) {
  const f = resolve(root, `content/${id}.json`);
  if (existsSync(f)) data[id] = JSON.parse(readFileSync(f, 'utf8'));
}
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, `${JSON.stringify(data, null, 2)}\n`);
console.log(`wrote ${out}`);

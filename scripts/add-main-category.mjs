#!/usr/bin/env node
/**
 * Sync `category: MainCategory` across every entry of src/data/mockData.ts.
 * Idempotent: inserts the field when missing, otherwise rewrites it in place.
 * Fine-grained DB category is inferred from the entry's cover image id (see
 * CATEGORY_IMAGE in export-bandung-data.mjs), with "Taman"/"park" names
 * winning over the catch-all buckets.
 *
 * Usage: node scripts/add-main-category.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const FILE = join(__dirname, '..', 'src', 'data', 'mockData.ts');

/** photo id → fine-grained category slug (mirrors CATEGORY_IMAGE in the export script). */
const IMAGE_TO_SLUG = {
  1450353: 'waterfall',
  1485894: 'viewpoint',
  240040: 'cave',
  2662116: 'camp_site',
  1671325: 'nature_reserve',
  158607: 'tea_plantation',
  2166559: 'other',
  1640777: 'culinary',
  1440476: 'culture',
  264636: 'shopping',
};

// park = recreational green spaces. nature = natural landscape features.
const NATURE_SLUGS = new Set(['waterfall', 'viewpoint', 'cave', 'hot_spring', 'crater', 'nature_reserve', 'tea_plantation']);
const PARK_SLUGS = new Set(['camp_site']);

function resolveMainCategory({ section, name, image }) {
  if (section === 'accommodations') return 'accomodation';

  const photoId = /\/photos\/(\d+)\//.exec(image || '')?.[1];
  const slug = IMAGE_TO_SLUG[photoId] || 'other';

  if (slug === 'culinary') return 'culinary';
  if (/\btaman\b|\bpark\b/i.test(name || '')) return 'park';
  if (NATURE_SLUGS.has(slug)) return 'nature';
  if (PARK_SLUGS.has(slug)) return 'park';
  return 'others';
}

const source = readFileSync(FILE, 'utf8');
const lines = source.split('\n');
const out = [];

let section = null;
let name = '';
let image = '';
let categoryHandled = false;

for (const line of lines) {
  if (line.startsWith('export const destinations')) section = 'destinations';
  else if (line.startsWith('export const accommodations')) section = 'accommodations';
  else if (line.startsWith('export const attractions')) section = 'attractions';

  const nameMatch = /^\s+name: "(.*)",$/.exec(line);
  if (nameMatch) name = nameMatch[1];

  const imageMatch = /^\s+image: "(.*)",$/.exec(line);
  if (imageMatch) image = imageMatch[1];

  const existing = /^(\s+)category: "(\w+)",$/.exec(line);
  if (existing) {
    const category = resolveMainCategory({ section, name, image });
    out.push(`${existing[1]}category: "${category}",`);
    name = '';
    image = '';
    categoryHandled = true;
    continue;
  }

  if (/^\s+coordinates: \[/.test(line) && section) {
    if (!categoryHandled) {
      const category = resolveMainCategory({ section, name, image });
      const indent = line.match(/^\s*/)[0];
      out.push(`${indent}category: "${category}",`);
    }
    name = '';
    image = '';
    categoryHandled = false;
  }

  out.push(line);
}

writeFileSync(FILE, out.join('\n'), 'utf8');

const counts = {};
for (const line of out) {
  const m = /^\s+category: "(\w+)",$/.exec(line);
  if (m) counts[m[1]] = (counts[m[1]] || 0) + 1;
}
console.log('Categories:', counts);

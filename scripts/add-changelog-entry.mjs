#!/usr/bin/env node
// Adds a release to its product's file in src/data/changelog/, or replaces its
// entry, newest version first. Run by .github/workflows/changelog.yml with the
// entry a release sends.
//
// Usage: node scripts/add-changelog-entry.mjs entry.json
//
// The entry comes from another repo and goes straight to a public page, so
// anything but the expected shape is refused.

import { readFileSync, writeFileSync } from 'node:fs';

const PRODUCTS = ['docent', 'studio'];
const TYPES = ['new', 'improved', 'fixed'];

function fail(message) {
  console.error(`Changelog entry refused: ${message}`);
  process.exit(1);
}

function text(value, what) {
  if (typeof value !== 'string' || !value.trim()) fail(`${what} is empty`);
  if (value.length > 300) fail(`${what} is too long`);
  return value.trim();
}

const raw = JSON.parse(readFileSync(process.argv[2], 'utf8')) ?? {};
if (!PRODUCTS.includes(raw.product)) fail('unknown product');
if (!/^\d+\.\d+\.\d+$/.test(raw.version ?? '')) fail('bad version');
if (!/^\d{4}-\d{2}-\d{2}$/.test(raw.date ?? '') || Number.isNaN(Date.parse(raw.date))) fail('bad date');
if (!Array.isArray(raw.changes) || raw.changes.length < 1 || raw.changes.length > 20) fail('bad changes');

const entry = {
  version: raw.version,
  date: raw.date,
  summary: text(raw.summary, 'summary'),
  changes: raw.changes.map((change) => {
    if (!TYPES.includes(change?.type)) fail(`unknown type ${change?.type}`);
    return { type: change.type, text: text(change.text, 'change') };
  }),
};

const FILE = `src/data/changelog/${raw.product}.json`;
const byVersion = (a, b) => b.version.localeCompare(a.version, 'en', { numeric: true });
const entries = JSON.parse(readFileSync(FILE, 'utf8')).filter((e) => e.version !== entry.version);
writeFileSync(FILE, `${JSON.stringify([...entries, entry].sort(byVersion), null, 2)}\n`);
console.log(`The ${raw.product} changelog has ${entry.version} (${entry.date})`);

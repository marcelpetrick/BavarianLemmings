// SPDX-FileCopyrightText: 2026 Marcel Petrick <mail@marcelpetrick.it>
// SPDX-License-Identifier: GPL-3.0-or-later

/**
 * coverage-badges.mjs: turn coverage/coverage-summary.json into shields.io endpoint files.
 *
 * The Pages workflow runs it after the pipeline, so the site serves the measured line and branch
 * coverage of the deployed commit, and the README badges read them. Nothing is committed back.
 *
 * Usage:      node scripts/coverage-badges.mjs [summary.json] [outDir]
 *             defaults: coverage/coverage-summary.json, dist/badges
 * Exit codes: 0 = files written, 1 = summary missing or unreadable
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [summaryPath = 'coverage/coverage-summary.json', outDir = 'dist/badges'] = process.argv.slice(2);
const total = JSON.parse(readFileSync(summaryPath, 'utf8')).total;

/** Badge colour: green at the 99 % gate, then yellow-green, yellow, red below 90 %. */
function colour(pct) {
  if (pct >= 99) return 'brightgreen';
  if (pct >= 95) return 'green';
  if (pct >= 90) return 'yellow';
  return 'red';
}

mkdirSync(outDir, { recursive: true });
for (const [key, label] of [
  ['lines', 'line coverage'],
  ['branches', 'branch coverage'],
]) {
  const pct = total[key].pct;
  const badge = { schemaVersion: 1, label, message: `${pct.toFixed(2)}%`, color: colour(pct) };
  writeFileSync(join(outDir, `coverage-${key}.json`), `${JSON.stringify(badge)}\n`);
  console.log(`${label}: ${badge.message}`);
}

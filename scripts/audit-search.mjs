import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import * as esbuild from 'esbuild';

const root = process.cwd();
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ff4tay-audit-search-'));
const outfile = path.join(tempDir, 'bundle.mjs');

try {
  await esbuild.build({
    entryPoints: [path.join(root, 'src/data/searchIndex.ts')],
    bundle: true,
    format: 'esm',
    platform: 'node',
    outfile,
    logLevel: 'silent',
  });

  const { CORE_SEARCH_DOCS, loadExtendedSearchDocs, searchDocs } = await import(
    pathToFileURL(outfile).href
  );
  const extended = await loadExtendedSearchDocs();
  const allDocs = [...CORE_SEARCH_DOCS, ...extended];

  const playerQueries = [
    'Mindflayer',
    'Pink Tail',
    'Rainbow Tail',
    'Lustful Lali-Ho',
    'Lunar Bahamut',
    'Lost Babil',
    'Calca',
    'Eblan Four',
    'Full Moon',
    'Sand Pearl',
    'Final Fantasy',
    'Adamant Armor',
    'Hero Shield',
    'Rubicante',
    'Shiva',
    'Dualcast',
  ];

  const failures = [];
  for (const q of playerQueries) {
    if (searchDocs(allDocs, q, 5).length === 0) {
      failures.push(`Zero search results for: ${q}`);
    }
  }

  if (failures.length > 0) {
    console.error('[audit:search] FAIL —\n' + failures.join('\n'));
    process.exit(1);
  }

  console.log(
    `[audit:search] PASS — ${allDocs.length} indexed search docs (${CORE_SEARCH_DOCS.length} core + ${extended.length} lazy). All ${playerQueries.length} veteran player queries verified.`,
  );
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}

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
    'Noctiluca',
    'Marquis Malboro',
    'Sorceress',
    'Lunar Dragon',
    'Wraith',
    'Omega',
    'Quarto Puppet',
    'Leshy',
    "Giant's Right Arm",
  ];

  const failures = [];
  for (const q of playerQueries) {
    if (searchDocs(allDocs, q, 5).length === 0) {
      failures.push(`Zero search results for: ${q}`);
    }
  }

  for (const secret of [
    'Maenad',
    'The Creator',
    'Creator1',
    "Zeromus's Malice",
    'Zeromus',
    'Golbez',
  ]) {
    const safeHits = searchDocs(allDocs, secret, 5, true);
    if (safeHits.length > 0) {
      failures.push(`Spoiler leaked under spoilerSafe=true for "${secret}": ${safeHits[0].id}`);
    }
  }

  for (const phrase of ['dark kain', 'dark knight cecil']) {
    for (const doc of allDocs) {
      const safeBlob = `${doc._safeTitleLower ?? ''} ${doc._safeSubtitleLower ?? ''} ${doc._safeKeywordsLower ?? ''}`;
      if (safeBlob.includes(phrase)) {
        failures.push(`Spoiler phrase "${phrase}" leaked in safe search fields: ${doc.id}`);
      }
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

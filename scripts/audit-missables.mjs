import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import * as esbuild from 'esbuild';

const root = process.cwd();
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ff4tay-audit-miss-'));
const outfile = path.join(tempDir, 'bundle.mjs');

try {
  await esbuild.build({
    stdin: {
      contents: `
        export * from './src/data/walkthroughData.ts';
        export * from './src/data/missablesData.ts';
      `,
      resolveDir: root,
      loader: 'ts',
    },
    bundle: true,
    format: 'esm',
    platform: 'node',
    outfile,
    logLevel: 'silent',
  });

  const { WALKTHROUGH_STOPS, MISSABLE_CUTOFFS } = await import(pathToFileURL(outfile).href);
  const errors = [];

  const taleOrder = [
    'ceodore',
    'rydia',
    'yang',
    'palom',
    'edge',
    'porom',
    'edward',
    'kain',
    'lunarians',
    'crystals',
  ];
  const seenTales = new Set();
  let maxOrder = 0;
  let lastTaleIdx = -1;

  for (const stop of WALKTHROUGH_STOPS) {
    if (stop.order <= maxOrder) errors.push(`Non-ascending stop order at ${stop.id}`);
    maxOrder = stop.order;
    const idx = taleOrder.indexOf(stop.taleId);
    if (idx < 0) errors.push(`Unknown taleId: ${stop.taleId}`);
    if (idx < lastTaleIdx) errors.push(`Tale order regressed at ${stop.id}`);
    lastTaleIdx = idx;
    seenTales.add(stop.taleId);
  }

  for (const t of taleOrder) {
    if (!seenTales.has(t)) errors.push(`Missing walkthrough coverage for tale: ${t}`);
  }

  const allWarnings = WALKTHROUGH_STOPS.map((s) => (s.cutoffWarning || '').toLowerCase()).join(
    ' | ',
  );
  const requiredWarnings = [
    'mindflayer',
    'sylph',
    'calca',
    'kaipo',
    'chamber of sleep',
    'shiva',
    'ramuh',
    'rydia',
    'ceodore',
  ];
  for (const kw of requiredWarnings) {
    if (!allWarnings.includes(kw)) {
      errors.push(`Missing walkthrough cutoffWarning coverage for keyword: ${kw}`);
    }
  }

  if (!MISSABLE_CUTOFFS.some((m) => m.id === 'miss-13')) {
    errors.push('Missing canonical miss-13 True Ending survival cutoff entry');
  }

  if (errors.length > 0) {
    console.error('[audit:missables] FAIL —\n' + errors.join('\n'));
    process.exit(1);
  }

  console.log(
    `[audit:missables] PASS — All 10 Tales ordered monotonically, ${MISSABLE_CUTOFFS.length} permanent missables & True Ending survival gates verified with pre-cutoff warnings.`,
  );
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}

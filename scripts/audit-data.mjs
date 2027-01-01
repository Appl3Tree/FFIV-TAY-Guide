import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import * as esbuild from 'esbuild';

const root = process.cwd();
const checkDist = process.argv.includes('--dist');

function fail(msg) {
  console.error(`[audit:data] FAIL — ${msg}`);
  process.exit(1);
}

// 1. Verify zero inline style={{ }} or dangerouslySetInnerHTML across src/
const srcDir = path.join(root, 'src');
function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (/\.(ts|tsx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

for (const file of walk(srcDir)) {
  const content = fs.readFileSync(file, 'utf8');
  if (content.includes('dangerouslySetInnerHTML')) {
    fail(`dangerouslySetInnerHTML forbidden in ${path.relative(root, file)}`);
  }
  if (/style=\{\{/.test(content)) {
    fail(`inline style={{}} forbidden in ${path.relative(root, file)}`);
  }
}

// 2. Verify strict lazy-chunk isolation
for (const coreFile of ['src/data/trackables.ts', 'src/data/searchIndex.ts']) {
  const content = fs.readFileSync(path.join(root, coreFile), 'utf8');
  const staticImportRe =
    /^import\s+(?!type\b).*from\s+['"]\.\/(moonTailsData|bandsEndgameData|achievementsData|encyclopediaData|bestiaryCatalog)['"]/m;
  if (staticImportRe.test(content)) {
    fail(`Static import of lazy data module detected in ${coreFile}`);
  }
}

// 3. Bundle TS data layer via esbuild and validate all invariants
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ff4tay-audit-data-'));
const outfile = path.join(tempDir, 'bundle.mjs');

try {
  await esbuild.build({
    stdin: {
      contents: `
        export * from './src/data/walkthroughData.ts';
        export * from './src/data/missablesData.ts';
        export * from './src/data/moonTailsData.ts';
        export * from './src/data/bandsEndgameData.ts';
        export * from './src/data/achievementsData.ts';
        export * from './src/data/encyclopediaData.ts';
        export * from './src/data/bestiaryCatalog.ts';
        export * from './src/data/trackables.ts';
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

  const mod = await import(pathToFileURL(outfile).href);
  const errors = [];
  const idSet = new Set();

  for (const item of mod.TRACKABLE_ITEMS) {
    if (!item.id || !item.label) errors.push('Empty trackable item');
    if (idSet.has(item.id)) errors.push(`Duplicate trackable ID: ${item.id}`);
    idSet.add(item.id);
  }

  if (mod.WALKTHROUGH_STOPS.length < 20) errors.push(`Expected >=20 stops, got ${mod.WALKTHROUGH_STOPS.length}`);
  if (mod.MISSABLE_CUTOFFS.length < 12) errors.push(`Expected >=12 missables, got ${mod.MISSABLE_CUTOFFS.length}`);
  if (mod.MOON_PHASES.length !== 4) errors.push('Expected 4 moon phases');
  if (mod.TAIL_TRADES.length !== 11) errors.push(`Expected 11 Tails, got ${mod.TAIL_TRADES.length}`);
  if (mod.SMALL_TAIL_SPOTS.length !== 21) errors.push(`Expected 21 Small Tails, got ${mod.SMALL_TAIL_SPOTS.length}`);
  if (mod.LUSTFUL_LALI_HO_SPOTS.length !== 8) errors.push(`Expected 8 Lustful Lali-Hos, got ${mod.LUSTFUL_LALI_HO_SPOTS.length}`);
  if (mod.ADAMANTITE_3D_SPOTS.length !== 10) errors.push(`Expected 10 3D Adamantite spots, got ${mod.ADAMANTITE_3D_SPOTS.length}`);
  if (mod.PLAYABLE_CHARACTERS.length !== 22) errors.push(`Expected 22 Heroes, got ${mod.PLAYABLE_CHARACTERS.length}`);
  if (mod.BAND_ABILITIES.length < 25) errors.push(`Expected >=25 Bands, got ${mod.BAND_ABILITIES.length}`);
  if (mod.STEAM_ACHIEVEMENTS.length !== 50) errors.push(`Expected 50 Steam achievements, got ${mod.STEAM_ACHIEVEMENTS.length}`);
  if (mod.CHALLENGE_DUNGEONS_2D.length < 9) errors.push(`Expected >=9 2D Challenge Dungeons, got ${mod.CHALLENGE_DUNGEONS_2D.length}`);

  // Verify full numbered 2D (#001-#363) & 3D (621 slots across 10 Tales) Bestiary catalogs
  if (mod.BESTIARY_2D_363.length !== 363) {
    errors.push(`Expected 363 2D PSP Bestiary entries, got ${mod.BESTIARY_2D_363.length}`);
  }
  const seen2d = new Set();
  let pspOnlyCount = 0;
  for (let i = 0; i < mod.BESTIARY_2D_363.length; i++) {
    const e = mod.BESTIARY_2D_363[i];
    if (e.number !== i + 1) errors.push(`2D Bestiary sequence mismatch at index ${i}: got #${e.number}`);
    if (seen2d.has(e.id)) errors.push(`Duplicate 2D Bestiary ID: ${e.id}`);
    seen2d.add(e.id);
    if (!e.name || !e.location || !e.hp || !e.weaknesses || !e.dropsOrSteal) {
      errors.push(`Incomplete 2D Bestiary entry: ${e.id}`);
    }
    if (e.enemyType === '?') errors.push(`Raw '?' enemyType on ${e.id}`);
    if (/scripted\/hatches/.test(e.dropsOrSteal) && e.name !== 'Mystery Egg') {
      errors.push(`Misused scripted/hatches on non-egg ${e.id}`);
    }
    if (e.editionTag === 'psp-only') pspOnlyCount++;
  }
  if (pspOnlyCount !== 11) errors.push(`Expected 11 PSP-only Lost Babil entries, got ${pspOnlyCount}`);

  if (mod.BESTIARY_3D_621.length !== 621) {
    errors.push(`Expected 621 3D per-Tale Bestiary slots, got ${mod.BESTIARY_3D_621.length}`);
  }
  const expected3d = {
    ceodore: 54, rydia: 48, yang: 40, palom: 46, edge: 57,
    porom: 50, edward: 30, kain: 54, lunarians: 51, crystals: 191,
  };
  const counts3d = {};
  const seen3d = new Set();
  for (const e of mod.BESTIARY_3D_621) {
    if (seen3d.has(e.id)) errors.push(`Duplicate 3D Bestiary ID: ${e.id}`);
    seen3d.add(e.id);
    const nextNum = (counts3d[e.taleId] ?? 0) + 1;
    if (e.number !== nextNum) errors.push(`3D Bestiary sequence mismatch on ${e.id}: expected #${nextNum}, got #${e.number}`);
    counts3d[e.taleId] = nextNum;
    if (
      !e.name ||
      !e.location ||
      e.location.length < 5 ||
      /^B\d+/.test(e.location) ||
      /^Location:?$/i.test(e.location) ||
      /Trap Door east/i.test(e.location) ||
      /^(Near |North of |Front of )/i.test(e.location)
    ) {
      errors.push(`Invalid 3D Bestiary location on ${e.id}: ${e.location}`);
    }
    if (/scripted\/hatches/.test(e.dropsOrSteal) && e.name !== 'Mystery Egg') {
      errors.push(`Misused scripted/hatches on non-egg ${e.id}`);
    }
  }
  for (const [tid, want] of Object.entries(expected3d)) {
    if (counts3d[tid] !== want) errors.push(`3D Bestiary ${tid} count ${counts3d[tid]} != ${want}`);
  }

  const bestiaryNames = new Set(mod.BESTIARY_ENTRIES.map((b) => b.name));
  for (const stop of mod.WALKTHROUGH_STOPS) {
    if (!idSet.has(stop.id)) errors.push(`Stop missing from TRACKABLE_ITEMS: ${stop.id}`);
    for (const p of stop.pickups) {
      if (!idSet.has(p.id)) errors.push(`Pickup missing from TRACKABLE_ITEMS: ${p.id}`);
    }
    for (const enemy of stop.inlineEnemies) {
      if (!bestiaryNames.has(enemy)) {
        errors.push(`Inline enemy not in BESTIARY_ENTRIES: ${enemy} (in ${stop.id})`);
      }
    }
  }

  const renderedIds = new Set();
  for (const stop of mod.WALKTHROUGH_STOPS) {
    renderedIds.add(stop.id);
    for (const p of stop.pickups) renderedIds.add(p.id);
  }
  for (const arr of [
    mod.MISSABLE_CUTOFFS,
    mod.TAIL_TRADES,
    mod.SMALL_TAIL_SPOTS,
    mod.LUSTFUL_LALI_HO_SPOTS,
    mod.ADAMANTITE_3D_SPOTS,
    mod.SUPERBOSSES,
    mod.STEAM_ACHIEVEMENTS,
  ]) {
    for (const row of arr) {
      renderedIds.add(row.id);
      if (!idSet.has(row.id)) errors.push(`Lazy dataset ID missing from TRACKABLE_ITEMS: ${row.id}`);
    }
  }
  for (const item of mod.TRACKABLE_ITEMS) {
    if (!renderedIds.has(item.id)) {
      errors.push(`Orphaned trackable ID has no rendered UI checkbox: ${item.id}`);
    }
  }

  if (errors.length > 0) fail(errors.join('\n'));

  if (checkDist) {
    const distAssets = path.join(root, 'dist', 'assets');
    if (!fs.existsSync(distAssets)) fail('dist/assets missing — run npm run build first');
    const files = fs.readdirSync(distAssets);
    const indexHtml = fs.readFileSync(path.join(root, 'dist', 'index.html'), 'utf8');
    for (const chunkPrefix of [
      'encyclopedia-reference',
      'bestiary-catalog',
      'achievements-data',
      'moon-tails-data',
      'bands-endgame-data',
      'firebase',
    ]) {
      if (!files.some((f) => f.startsWith(chunkPrefix) && f.endsWith('.js'))) {
        fail(`Expected lazy chunk "${chunkPrefix}-*.js" not emitted in dist/assets`);
      }
      if (indexHtml.includes(`assets/${chunkPrefix}-`)) {
        fail(`Lazy chunk "${chunkPrefix}" leaked into dist/index.html cold load!`);
      }
    }
    if (
      indexHtml.includes('__CSP__') ||
      indexHtml.includes("'unsafe-inline'") ||
      indexHtml.includes('*.firebaseapp.com') ||
      !indexHtml.includes("style-src 'self'") ||
      !indexHtml.includes("font-src 'self'")
    ) {
      fail('dist/index.html failed strict production CSP audit');
    }
  }

  console.log(
    `[audit:data] PASS — ${mod.ALL_TRACKABLE_IDS.length} trackables, ${mod.WALKTHROUGH_STOPS.length} stops across 10 Tales, ${mod.MISSABLE_CUTOFFS.length} missables, ${mod.TAIL_TRADES.length} Tails, ${mod.SMALL_TAIL_SPOTS.length} Small Tails, ${mod.LUSTFUL_LALI_HO_SPOTS.length} Lali-Hos, ${mod.ADAMANTITE_3D_SPOTS.length} Adamantite, ${mod.PLAYABLE_CHARACTERS.length} Heroes, ${mod.BAND_ABILITIES.length} Bands, ${mod.SUPERBOSSES.length} Superbosses, ${mod.BESTIARY_ENTRIES.length} curated + ${mod.BESTIARY_3D_621.length} 3D slots + ${mod.BESTIARY_2D_363.length} 2D Bestiary, ${mod.ARMORY_ITEMS.length} Armory, ${mod.REGIONAL_SHOPS.length} Shops, ${mod.STEAM_ACHIEVEMENTS.length} Achievements, 0 inline styles, 0 unsafe sinks.`,
  );
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}

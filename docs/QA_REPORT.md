# Final Fantasy IV: The After Years (`FFIV-TAY-Guide`) — Automated & Real Browser QA Report

## 1. Automated Verification Battery (All Green Post-Final-Edit)
- `npm run typecheck` (`tsc -b`): **PASS** (0 errors)
- `npm run lint` (`eslint .`): **PASS** (0 errors, 0 warnings)
- `npm test` (`vitest run`): **PASS** (4 test files, 10/10 unit tests passing — storage/backup sanitization, prototype pollution rejection, slug guard, sync conflict merge, edition-aware progress & True Ending gates, search index & spoiler redaction)
- `npm run audit:data`: **PASS** — 182 canonical trackables (182/182 rendered in UI, 0 orphans), 22 stops across all 10 Tales, 14 missables, 11 Tail Collector trades, 21 Small Tails, 8 Lustful Lali-Ho magazines, 10 fixed 3D Adamantite spots, 22 permanent heroes, 28 Bands, 11 Superbosses, 63 Bestiary entries (100% inline enemy match), 31 Armory items, 6 Shops, 50 Steam Achievements, 0 inline `style={{}}`, 0 `dangerouslySetInnerHTML`, 0 dropped Tailwind `var(--...)/opacity` utilities.
- `npm run audit:missables`: **PASS** — All 10 Tales strictly ordered monotonically with pre-cutoff warning banners for every permanent missable and True Ending gate.
- `npm run audit:search`: **PASS** — 411 indexed docs (172 core + 239 lazy), all 16 veteran queries verified.
- `npm run build` + `scripts/postbuild.mjs` + `node scripts/audit-data.mjs --dist`: **PASS** — `dist/404.html` generated, strict `style-src 'self'` + `font-src 'self'` + `object-src 'none'` CSP verified (0 `'unsafe-inline'`, 0 `*.firebaseapp.com` wildcards), all 5 lazy chunks isolated (`encyclopedia-reference`, `achievements-data`, `moon-tails-data`, `bands-endgame-data`, `firebase`).
- `npm audit --omit=dev`: **PASS** (0 production vulnerabilities).

## 2. Real Headless Chromium QA (`vite preview` @ `127.0.0.1:4178`)
- **Cold-Load Network Audit:** Only `theme-init.js`, `index-*.js`, and `vendor-*.js` fetched on cold load — **0 B cold-load** across all 5 lazy chunks (`encyclopedia-reference`, `achievements-data`, `moon-tails-data`, `bands-endgame-data`, `firebase`).
- **Console / Page / Network Errors:** **0** console errors, **0** uncaught page errors, **0** failed requests.
- **Full 9-Tab Spoiler-Safe Audit (`spoilerSafe: true`):** Verified **0** raw `[[SPOILER:` tokens, **0** literal `` `???` `` backticks, and **0** unredacted `Golbez`, `Maenad`, or `The Creator` leaks across every single tab.
- **Interactive Workflows Verified:**
  - Desktop (`1440x900`) Dark & Light theme toggle + full nav bar fit (`navFits: true`, `0` horizontal overflow).
  - Walkthrough inline Bestiary accordion expansion (zero redirects) + checkbox localStorage reload persistence.
  - Interactive `MoonPhaseCycleSchematic` click (`Full Moon`) filtering rare spawns live.
  - Command Palette (`⌘K`) ARIA combobox search (`Mindflayer`, `Pink Tail`) + cross-tab lazy sub-tab deep-link (`#tail-pink` mounted & focused).
  - Auth modal offline fallback + password-manager-safe `shellRef.current.inert === true`.
  - Tablet (`768x1024` → `1280x800`) rotation drawer auto-close + `shellRef.current.inert` unlock verified.
  - Mobile (`390x844`) header fit (`Sync` button inside 390px, `0` horizontal overflow) + `Escape` drawer close verified.
- **Visual SVG Inspection (Screenshots Reviewed):**
  - `TenTalesConvergenceSchematic` (Dark & Light): Crisp column headers, two-bus connector routing, zero clipping on 10A/10B/10C, Tale 8 redacted as `Hooded Man`.
  - `MoonPhaseCycleSchematic`: Balanced left/right margins, generous central dashed ring breathing room.
  - `TrueMoonDepthsSchematic`: Clean left/right floor boxes, zero gutter overflow, 100% spoiler-safe labels.

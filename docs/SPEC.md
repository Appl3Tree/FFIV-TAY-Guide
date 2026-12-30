# Final Fantasy IV: The After Years (`FFIV-TAY-Guide`) — Bespoke Specification

## 1. Visual Identity & Atmosphere
- **Theme Pair:**
  - **Dark (`dark`, default):** *True Moon Eclipse Midnight* — cosmic sapphire-black obsidian (`#070b14`), celestial observatory glass panels (`#11192d`), Baron Red Wings crystal azure (`#38bdf8`), True Moon silver-violet (`#c084fc`), and Lunar Eclipse amber (`#fbbf24`).
  - **Light (`light`):** *Baron Airship Daylight & Mysidian Starlight* — crisp starlight alabaster (`#f3f5fa`), clean observatory cards (`#ffffff`), deep royal Baron blue (`#0369a1`), imperial lunar violet (`#7e22ce`), and antique solar bronze (`#b45309`).
- **Typography:** Self-hosted `@fontsource/cinzel` (display/headers), `@fontsource/inter` (body), `@fontsource/jetbrains-mono` (stats, HP, prices, moon modifiers, progress telemetry) — zero external font CDNs (`font-src 'self'`).
- **Custom Visuals:** 3 bespoke, verified, 100% spoiler-safe inline SVG schematics:
  1. `TenTalesConvergenceSchematic` — 10-Tale import/convergence graph into *The Crystals* (Earth → True Moon).
  2. `MoonPhaseCycleSchematic` — Interactive 4-phase Age of the Moon celestial dial (`New → Waxing → Full → Waning`) with live modifier highlights (`+25%` / `-25%`).
  3. `TrueMoonDepthsSchematic` — Toggleable 3D (13F Depths + 4 Lunar Eidolons) vs 2D PSP (29F Depths + Retro FF I–VI Bosses + Lost Babil) True Moon cutaway.

## 2. Live Edition Lens (`editionMode`) & Playstyle (`guideMode`)
- **Editions Supported:**
  - `remake-3d`: **3D Remake** (PC/Steam, iOS, Android, Apple Arcade) — 10 Tales, 50 Achievements, 621 Bestiary entries, 13F Depths, 4 Lunar Eidolons, NG+ Dualcast carryover, auto-unlocked Bands, no Challenge Dungeons, Eblan Four safe.
  - `psp-2d`: **2D PSP *The Complete Collection*** — 10 Tales + 10 Challenge Dungeons, 363 Bestiary entries, 29F Depths + Retro FF I–VI Bosses + PSP-exclusive *Lost Babil* (500,000 gil), Eblan Four permanent death risk, Waxing Moon Calca/Brina Mythril parts, Search for Bands, Developers' Office.
  - `wiiware-2d`: **2D WiiWare (2009)** — Ceodore & Kain merged (no Ceodore Challenge Dungeon), retro Depths bosses, no Lost Babil, per-Tale level caps.
- **Guide Modes:**
  - `completionist` (default): All side pickups, Moon-phase spawns, Tails, Small Tails, Lustful Lali-Hos, Bands, Eidolons, Adamantite, and postgame superbosses.
  - `story`: Streamlined critical path while NEVER hiding permanent missable cutoffs or True Ending survival gates.

## 3. Spoiler-Safe Architecture (Default ON)
- Late-game twists redacted cleanly with click-to-reveal inline chips when `spoilerSafe: true`:
  - `Hooded Man` → Kain Highwind
  - `Man in Black` → Golbez
  - `Mysterious Girl` → Maenad
  - `Dark Knight` → Dark Knight Cecil
  - `True Moon` purpose → artificial vessel built by The Creator
  - `Final Boss` → The Creator
- Spoiler protection NEVER hides point-of-no-return banners, party requirements, or missable pickup steps.

## 4. Navigation & Zero-Redirect Ergonomics
9 focused views:
1. `hub` — Lunar Command Hub & True Ending Readiness
2. `walkthrough` — 10-Tale Side-by-Side Walkthrough (inline Bestiary, inline Shops, inline Pickups, inline Boss Guides, inline PONR banners, Edition-Delta callouts)
3. `missables` — Permanent Missables & True Ending Survival Ledger
4. `moon-tails` — Age of the Moon Dial, Rare Spawns, 11 Colored/Pink/Rainbow Tails, 21 Small Tails, Bronze/Silver Exchanges & Adamantite
5. `bands` — 22 Playable Characters & 28+ Essential/Boss-Melting Bands
6. `endgame` — True Moon Subterrane, Depths, 3D Lunar Eidolons vs 2D Retro Bosses & Lost Babil, 2D Challenge Dungeons
7. `codex` — Lazy-loaded Bestiary, Armory & Shops Encyclopedia (`0 B` cold-load chunk)
8. `achievements` — All 50 Steam/Mobile Achievements + PSP RetroAchievements summary
9. `notes` — Personal Lunar Log, Prototype-Safe JSON Export/Import & Cloud Sync

## 5. Security, Sync & Performance Contract
- Firebase Auth + Firestore path `/users/{uid}/guides/ff4-tay` (schema v2, localStorage `ff4tayGuide.state.v2`).
- Password-manager-safe modal isolation via `shellRef.current.inert = isModalOpen` (never trapping browser autofill overlays) + `matchMedia('(min-width: 1024px)')` drawer reset on orientation change.
- Strict CSP (`style-src 'self'`, `font-src 'self'`, zero inline `<style>`, zero `dangerouslySetInnerHTML`, `assetsInlineLimit: 0`).
- Zero-cold-load lazy chunks (`encyclopedia-reference`, `achievements-data`, `moon-tails-data`, `bands-endgame-data`).

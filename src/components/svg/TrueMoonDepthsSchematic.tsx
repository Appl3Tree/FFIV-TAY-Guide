import type { EditionMode } from '../../types/guide';

interface TrueMoonDepthsSchematicProps {
  editionMode: EditionMode;
  spoilerSafe: boolean;
}

export function TrueMoonDepthsSchematic({
  editionMode,
  spoilerSafe,
}: TrueMoonDepthsSchematicProps) {
  const is3d = editionMode === 'remake-3d';
  const isPsp = editionMode === 'psp-2d';
  const darkKnightLabel = spoilerSafe ? 'Dark Knight Gate (4-Hero Party!)' : 'Dark Knight Cecil (Golbez Survival!)';
  const finalLabel = spoilerSafe ? 'Bottommost Depths — Final Boss' : 'Bottommost Depths — The Creator';
  const mGirlLabel = spoilerSafe ? 'Mysterious Girl & Bahamut' : 'Maenad & Bahamut';

  return (
    <div className="lunar-card overflow-hidden rounded-2xl p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-lunar)]">
            Verified True Moon Vertical Cutaway Schematic
          </p>
          <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
            {is3d
              ? '3D Remake True Moon — Subterrane + 13-Floor Depths (4 Lunar Eidolons)'
              : '2D PSP / WiiWare True Moon — Subterrane + 29-Floor Depths (Retro Bosses)'}
          </h3>
        </div>
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
          Switch Edition Lens above to compare 3D vs 2D
        </span>
      </div>

      <svg
        viewBox="0 0 920 390"
        className="h-auto w-full"
        role="img"
        aria-label="True Moon Subterrane and Depths vertical schematic comparing floor milestones, Tail farms, Eidolon gates, and superbosses"
      >
        {/* Left column: Surface & Subterrane (shared core + 3D/2D floors) */}
        <text x="20" y="26" className="svg-title" fontSize="12.5">
          1. TRUE MOON SURFACE &amp; SUBTERRANE
        </text>
        <text x="480" y="26" className="svg-title" fontSize="12.5">
          2. THE DEPTHS ({is3d ? '13 FLOORS · 3D REMAKE' : '29 FLOORS · 2D COMPLETE'})
        </text>

        {/* Surface + ??? Hub */}
        <rect x="20" y="42" width="415" height="68" rx="10" className="svg-node-bg" strokeWidth="1.4" />
        <rect x="20" y="42" width="6" height="68" rx="3" fill="var(--accent-baron)" />
        <text x="36" y="64" className="svg-label" fontSize="12.5" fontWeight="700">
          Surface &amp; Lunar Whale Teleport → ??? Hub
        </text>
        <text x="36" y="82" className="svg-sub" fontSize="10.8">
          • Waning Moon: Gray Coeurl (Gray Tail) · 3D Float Crystal returns to Earth
        </text>
        <text x="36" y="99" fill="var(--accent-amber)" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          • ???: Tail Collector (11) · Tradingway · LLH #8 (2F Bed)
        </text>

        {/* Subterrane B1-B7 */}
        <rect x="20" y="126" width="415" height="76" rx="10" className="svg-node-bg" strokeWidth="1.4" />
        <rect x="20" y="126" width="6" height="76" rx="3" fill="var(--accent-lunar)" />
        <text x="36" y="148" className="svg-label" fontSize="12.5" fontWeight="700">
          Subterrane B4–B7 (Tail &amp; Bomb Farms)
        </text>
        <text x="36" y="166" className="svg-sub" fontSize="10.8">
          • B4 New: Ebony Dragon · B5 Waxing: Shadow Dragon · B5 Full: Flan Princess
        </text>
        <text x="36" y="184" className="svg-sub" fontSize="10.8">
          • B5 SE: Bomb Summon Drop · B7 New: Behemoth (Purple Tail)
        </text>

        {/* Subterrane Gates */}
        <rect x="20" y="218" width="415" height="84" rx="10" className="svg-node-bg" strokeWidth="1.5" />
        <rect x="20" y="218" width="6" height="84" rx="3" fill="var(--accent-danger)" />
        <text x="36" y="240" className="svg-label" fontSize="12.5" fontWeight="700">
          Subterrane Boss &amp; Survival Gates (B8–B12 / Lair)
        </text>
        <text x="36" y="258" className="svg-sub" fontSize="10.8">
          • Edge solo vs Rubicante (Fire Scarf) · Rydia required for Asura &amp; Leviathan
        </text>
        <text x="36" y="276" fill="var(--accent-danger)" fontSize="10.8" fontWeight="700">
          • {darkKnightLabel}
        </text>
        <text x="36" y="293" fill="var(--accent-lunar)" fontSize="10.2" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          {is3d
            ? '• 3D Lair of the Father: Lunar Dragon (105k HP) → Dualcast!'
            : '• 2D B8–B12: White, Green, Red, Blue & Gold Dragon Tail Floors'}
        </text>

        {/* B1F Namingway/Hummingway Shop */}
        <rect x="20" y="318" width="415" height="58" rx="10" className="svg-node-bg" strokeWidth="1.4" />
        <rect x="20" y="318" width="6" height="58" rx="3" fill="var(--accent-success)" />
        <text x="36" y="340" className="svg-label" fontSize="12.2" fontWeight="700">
          Depths B1F — Namingway Shop &amp; Interdimensional Elevator
        </text>
        <text x="36" y="359" className="svg-sub" fontSize="10.5">
          Elixir 100k · Dry Ether 50k · Fuma Shuriken 50k · Cottage 500 · Full Party Swap
        </text>

        {/* Bridge arrow */}
        <path d="M 435 346 L 474 86" fill="none" className="svg-baron-stroke" strokeWidth="2" strokeDasharray="5 3" />

        {/* Right column: Depths (Edition-aware!) */}
        {is3d ? (
          <>
            <rect x="480" y="42" width="420" height="68" rx="10" className="svg-node-bg" strokeWidth="1.5" />
            <rect x="480" y="42" width="6" height="68" rx="3" fill="var(--accent-danger)" />
            <text x="496" y="64" className="svg-label" fontSize="12.5" fontWeight="700">
              Depths B4 — {mGirlLabel} (MUST BRING RYDIA!)
            </text>
            <text x="496" y="83" className="svg-sub" fontSize="10.8">
              • Without Rydia: instant Mega Flare wipe. With Rydia + Asura/Leviathan:
            </text>
            <text x="496" y="99" className="svg-sub" fontSize="10.5">
              Bahamut destroys the caster and rejoins Rydia&apos;s Summon list.
            </text>

            <rect x="480" y="126" width="420" height="176" rx="10" className="svg-node-bg" strokeWidth="1.5" />
            <rect x="480" y="126" width="6" height="176" rx="3" fill="var(--accent-amber)" />
            <text x="496" y="149" className="svg-label" fontSize="12.5" fontWeight="700">
              Depths B10–B12 — 3D Chest Superbosses (Lunar Eidolons)
            </text>
            <text x="496" y="175" fill="var(--accent-baron)" fontSize="11.2" fontFamily="JetBrains Mono, monospace" fontWeight="700">
              B10 · Lunar Odin (95,000 HP, Lv 99) → Ragnarok
            </text>
            <text x="496" y="194" className="svg-sub" fontSize="10.5">
              Unlocks &quot;To the Moon and Back&quot; · Lightning weakness; survive Zantetsuken.
            </text>
            <text x="496" y="221" fill="var(--accent-baron)" fontSize="11.2" fontFamily="JetBrains Mono, monospace" fontWeight="700">
              B11 · Lunar Leviathan (Chest Boss) → Hero&apos;s Shield
            </text>
            <text x="496" y="240" className="svg-sub" fontSize="10.5">
              Unlocks &quot;Bodacious Aegis&quot; · Opens with lethal Tidal Wave; stack Shell/HP.
            </text>
            <text x="496" y="267" fill="var(--accent-lunar)" fontSize="11.2" fontFamily="JetBrains Mono, monospace" fontWeight="700">
              B12 · Lunar Bahamut (500,000 HP, Lv 99) → Ultima Weapon
            </text>
            <text x="496" y="286" className="svg-sub" fontSize="10.5">
              Unlocks &quot;This Is a Knife&quot; · Reflect Mega Flare + BDL Bands (Final Fantasy).
            </text>
          </>
        ) : (
          <>
            <rect x="480" y="42" width="420" height="106" rx="10" className="svg-node-bg" strokeWidth="1.5" />
            <rect x="480" y="42" width="6" height="106" rx="3" fill="var(--accent-amber)" />
            <text x="496" y="64" className="svg-label" fontSize="12.5" fontWeight="700">
              Depths B5–B15 — Retro FFI–VI Boss Gauntlet (2D Only)
            </text>
            <text x="496" y="83" className="svg-sub" fontSize="10.6">
              • B5: Lich, Marilith, Kraken, Tiamat · B9: King Behemoth, Astaroth, Iron Giant
            </text>
            <text x="496" y="101" className="svg-sub" fontSize="10.6">
              • B12: Cerberus, Ahriman, Echidna, Twinhead Dragon
            </text>
            <text x="496" y="120" fill="var(--accent-amber)" fontSize="10.8" fontFamily="JetBrains Mono, monospace" fontWeight="700">
              • B14: Omega, Gilgamesh, Nova Dragon, Atomos
            </text>
            <text x="496" y="137" fill="var(--accent-amber)" fontSize="10.8" fontFamily="JetBrains Mono, monospace" fontWeight="700">
              • B15: Ghost Train, Deathgaze, Ultima Weapon, Orthros
            </text>

            <rect x="480" y="162" width="420" height="62" rx="10" className="svg-node-bg" strokeWidth="1.5" />
            <rect x="480" y="162" width="6" height="62" rx="3" fill="var(--accent-danger)" />
            <text x="496" y="185" className="svg-label" fontSize="12.5" fontWeight="700">
              Depths B20 — {mGirlLabel} (MUST BRING RYDIA!)
            </text>
            <text x="496" y="205" className="svg-sub" fontSize="10.6">
              • Fighting without Rydia causes an instant Mega Flare wipe.
            </text>

            <rect x="480" y="238" width="420" height="64" rx="10" className="svg-node-bg" strokeWidth="1.5" />
            <rect x="480" y="238" width="6" height="64" rx="3" fill="var(--accent-lunar)" />
            <text x="496" y="261" className="svg-label" fontSize="12.5" fontWeight="700">
              {isPsp
                ? 'PSP Post-Clear Superboss: Lost Babil (??? · 500,000 Gil)'
                : 'WiiWare 2D Note: No Lost Babil (PSP Exclusive)'}
            </text>
            <text x="496" y="281" className="svg-sub" fontSize="10.6">
              {isPsp
                ? '• 3-party multi-part fight via Challengingway (PSP Exclusive; absent in Wii/3D).'
                : '• Omega, Nova Dragon, Deathgaze & Ultima Weapon are the top WiiWare fights.'}
            </text>
          </>
        )}

        {/* Bottommost Depths Finale */}
        <rect x="480" y="318" width="420" height="58" rx="10" className="svg-node-bg" strokeWidth="1.6" />
        <rect x="480" y="318" width="6" height="58" rx="3" fill="var(--accent-lunar)" />
        <text x="496" y="341" className="svg-label" fontSize="12.5" fontWeight="700">
          {finalLabel}
        </text>
        <text x="496" y="360" className="svg-sub" fontSize="10.6">
          {is3d
            ? '• Clearing unlocks 3D NG+ (carries Levels, HP, MP & Dualcast!)'
            : isPsp
              ? '• Clearing unlocks PSP Lost Babil via Challengingway in ???'
              : '• Clearing concludes the 2D WiiWare campaign (no NG+ or Lost Babil).'}
        </text>
      </svg>
    </div>
  );
}

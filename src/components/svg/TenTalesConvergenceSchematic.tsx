import type { EditionMode, TaleId } from '../../types/guide';

interface TenTalesConvergenceSchematicProps {
  spoilerSafe: boolean;
  editionMode: EditionMode;
  onSelectTale?: (taleId: TaleId) => void;
}

export function TenTalesConvergenceSchematic({
  spoilerSafe,
  editionMode,
  onSelectTale,
}: TenTalesConvergenceSchematicProps) {
  const kainLabel = spoilerSafe ? "8. Hooded Man's Tale" : "8. Kain's Tale";
  const lunariansLead = spoilerSafe ? 'Man in Black & Fusoya' : 'Golbez & Fusoya';
  const finaleBoss = spoilerSafe ? 'Bottommost Finale' : 'The Creator';
  const is2d = editionMode !== 'remake-3d';

  const tales: {
    id: TaleId;
    label: string;
    sub: string;
    x: number;
    y: number;
    badge: string;
    accent: string;
  }[] = [
    { id: 'ceodore', label: "1. Ceodore's Tale", sub: 'Baron · Mist Cave', x: 18, y: 54, badge: 'Lali-Ho #1 · Blue Tail', accent: 'var(--accent-baron)' },
    { id: 'rydia', label: "2. Rydia's Tale", sub: 'Underworld · Agart', x: 18, y: 120, badge: 'Goblin · Calca/Brina', accent: 'var(--accent-success)' },
    { id: 'yang', label: "3. Yang's Tale", sub: 'Fabul · Crater', x: 18, y: 186, badge: 'Lali-Ho #2 · Red Tail', accent: 'var(--accent-amber)' },
    { id: 'palom', label: "4. Palom's Tale", sub: 'Troia · Lodestone', x: 18, y: 252, badge: 'Mindflayer! · Lali-Ho #3', accent: 'var(--accent-danger)' },
    { id: 'edge', label: "5. Edge's Tale", sub: 'Eblan Four · Babil', x: 18, y: 318, badge: is2d ? '2D Survival! · Lali-Ho #4' : 'Lali-Ho #4 · Cockatrice', accent: 'var(--accent-lunar)' },
    { id: 'porom', label: "6. Porom's Tale", sub: 'Mysidia · Ordeals', x: 258, y: 78, badge: 'White Tail · Whale', accent: 'var(--accent-baron)' },
    { id: 'edward', label: "7. Edward's Tale", sub: 'Damcyan · Waterway', x: 258, y: 156, badge: 'Full Moon · Gold Tail', accent: 'var(--accent-amber)' },
    { id: 'kain', label: kainLabel, sub: 'Kaipo · Mt. Ordeals', x: 258, y: 234, badge: 'Lali-Ho #6! · Gray Tail', accent: 'var(--accent-danger)' },
    { id: 'lunarians', label: "9. Lunarians' Tale", sub: lunariansLead, x: 258, y: 312, badge: 'Lali-Ho #7! · Ebony Tail', accent: 'var(--accent-lunar)' },
  ];

  return (
    <div className="lunar-card overflow-hidden rounded-2xl p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-lunar)]">
            How All 10 Tales Connect
          </p>
          <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
            Choose a Tale to Open Its Walkthrough
          </h3>
        </div>
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
          {editionMode === 'wiiware-2d'
            ? 'WiiWare: Tales 1 & 8 merged'
            : editionMode === 'psp-2d'
              ? 'PSP 2D: 10 Tales + 10 Challenge Dungeons'
              : '3D Remake: All 10 Tales + 10 Fixed Adamantite'}
        </span>
      </div>

      <svg
        viewBox="0 0 960 398"
        className="h-auto w-full"
        role="group"
        aria-label="Map of the ten tales and how they lead to The Crystals"
      >
        <defs>
          <marker id="tay-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-lunar)" />
          </marker>
        </defs>

        <text x="18" y="28" className="svg-title" fontSize="12">
          TALES 1–5
        </text>
        <text x="258" y="28" className="svg-title" fontSize="12">
          TALES 6–9
        </text>
        <text x="530" y="28" className="svg-title" fontSize="12">
          TALE 10: THE CRYSTALS (22-HERO FINALE)
        </text>

        {/* Clean two-bus connector routing: Column 1 gathers onto x=242 vertical bus -> bottom/top bypass; Column 2 converges at x=496 -> Stage 10 */}
        <path d="M 242 80 L 242 344 M 242 344 C 242 384, 496 384, 496 240" fill="none" className="svg-accent-stroke" strokeWidth="1.5" />
        {tales.map((t) => {
          const startX = t.x + 210;
          const startY = t.y + 26;
          if (t.x < 100) {
            return (
              <path
                key={`link-${t.id}`}
                d={`M ${startX} ${startY} L 242 ${startY}`}
                fill="none"
                className="svg-accent-stroke"
                strokeWidth="1.4"
              />
            );
          }
          return (
            <path
              key={`link-${t.id}`}
              d={`M ${startX} ${startY} C 492 ${startY}, 496 198, 524 198`}
              fill="none"
              className="svg-accent-stroke"
              strokeWidth="1.5"
              markerEnd="url(#tay-arrow)"
            />
          );
        })}
        <path d="M 496 240 L 524 240" fill="none" className="svg-accent-stroke" strokeWidth="1.6" markerEnd="url(#tay-arrow)" />

        {/* Tale nodes 1-9 */}
        {tales.map((t) => (
          <g
            key={t.id}
            onClick={() => onSelectTale?.(t.id)}
            onKeyDown={(e) => {
              if (onSelectTale && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                onSelectTale(t.id);
              }
            }}
            role={onSelectTale ? 'button' : undefined}
            tabIndex={onSelectTale ? 0 : undefined}
            aria-label={onSelectTale ? `Open walkthrough for ${t.label}` : undefined}
            className={onSelectTale ? 'cursor-pointer' : undefined}
          >
            <rect
              x={t.x}
              y={t.y}
              width="210"
              height="52"
              rx="10"
              className="svg-node-bg"
              strokeWidth="1.3"
            />
            <rect x={t.x} y={t.y} width="5" height="52" rx="2.5" fill={t.accent} />
            <text x={t.x + 14} y={t.y + 19} className="svg-label" fontSize="12" fontWeight="700">
              {t.label}
            </text>
            <text x={t.x + 14} y={t.y + 34} className="svg-sub" fontSize="10.5">
              {t.sub}
            </text>
            <text x={t.x + 14} y={t.y + 47} fill={t.accent} fontSize="9.8" fontFamily="JetBrains Mono, monospace" fontWeight="700">
              {t.badge}
            </text>
          </g>
        ))}

        {/* Tale 10 Stage A: Earth Gathering */}
        <g
          onClick={() => onSelectTale?.('crystals')}
          onKeyDown={(e) => {
            if (onSelectTale && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              onSelectTale('crystals');
            }
          }}
          role={onSelectTale ? 'button' : undefined}
          tabIndex={onSelectTale ? 0 : undefined}
          aria-label={onSelectTale ? 'Open Tale 10 Earth Gathering walkthrough' : undefined}
          className={onSelectTale ? 'cursor-pointer' : undefined}
        >
          <rect x="528" y="64" width="414" height="98" rx="12" className="svg-node-bg" strokeWidth="1.6" />
          <rect x="528" y="64" width="414" height="6" rx="3" fill="var(--accent-baron)" />
          <text x="544" y="90" className="svg-label" fontSize="13" fontWeight="700">
            10A. Earth Gathering &amp; Non-Lethal Eidolons
          </text>
          <text x="544" y="109" className="svg-sub" fontSize="11">
            • Mysidia FIRST (Ramuh) → Agart (Titan) → Lodestone (Shiva)
          </text>
          <text x="544" y="126" className="svg-sub" fontSize="11">
            • 21 Small Tails → Eblan Cave (14 = Rainbow Tail, 7 = Colored)
          </text>
          <text x="544" y="143" fill="var(--accent-amber)" fontSize="10.2" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            • West Damcyan Chocobo Forest (Chocobo Summon)
          </text>
        </g>

        <path d="M 735 162 L 735 190" className="svg-baron-stroke" strokeWidth="2" markerEnd="url(#tay-arrow)" />

        {/* Tale 10 Stage B: True Moon Subterrane */}
        <g
          onClick={() => onSelectTale?.('crystals')}
          onKeyDown={(e) => {
            if (onSelectTale && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              onSelectTale('crystals');
            }
          }}
          role={onSelectTale ? 'button' : undefined}
          tabIndex={onSelectTale ? 0 : undefined}
          aria-label={onSelectTale ? 'Open Tale 10 True Moon Subterrane walkthrough' : undefined}
          className={onSelectTale ? 'cursor-pointer' : undefined}
        >
          <rect x="528" y="194" width="414" height="92" rx="12" className="svg-node-bg" strokeWidth="1.6" />
          <rect x="528" y="194" width="414" height="6" rx="3" fill="var(--accent-danger)" />
          <text x="544" y="219" className="svg-label" fontSize="13" fontWeight="700">
            10B. True Moon Subterrane (Keep the Party Alive)
          </text>
          <text x="544" y="238" className="svg-sub" fontSize="11">
            • Bring Rydia for Asura &amp; Leviathan · Edge solo vs Rubicante
          </text>
          <text x="544" y="255" fill="var(--accent-danger)" fontSize="10.8" fontWeight="700">
            • TRUE ENDING: Bring {spoilerSafe ? 'Man in Black' : 'Golbez'} + Cecil + Rosa + Ceodore!
          </text>
          <text x="544" y="272" className="svg-sub" fontSize="10.5">
            • Rest at EVERY True Moon save point for camp-scene Bands
          </text>
        </g>

        <path d="M 735 286 L 735 312" className="svg-baron-stroke" strokeWidth="2" markerEnd="url(#tay-arrow)" />

        {/* Tale 10 Stage C: Depths & Finale */}
        <g
          onClick={() => onSelectTale?.('crystals')}
          onKeyDown={(e) => {
            if (onSelectTale && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              onSelectTale('crystals');
            }
          }}
          role={onSelectTale ? 'button' : undefined}
          tabIndex={onSelectTale ? 0 : undefined}
          aria-label={onSelectTale ? 'Open Tale 10 Depths walkthrough' : undefined}
          className={onSelectTale ? 'cursor-pointer' : undefined}
        >
          <rect x="528" y="316" width="414" height="66" rx="12" className="svg-node-bg" strokeWidth="1.6" />
          <rect x="528" y="316" width="414" height="6" rx="3" fill="var(--accent-lunar)" />
          <text x="544" y="340" className="svg-label" fontSize="12.5" fontWeight="700">
            10C. Depths ({is2d ? '29F · B20 Bahamut' : '13F · B4 Bahamut'}) → {finaleBoss}
          </text>
          <text x="544" y="358" className="svg-sub" fontSize="10.6">
            • Rydia required for Bahamut · ??? Teleport (Lali-Ho #8, 11 Tails, Adamant)
          </text>
          <text x="544" y="374" fill="var(--accent-lunar)" fontSize="9.6" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            {editionMode === 'psp-2d'
              ? '• Classic FF I–VI bosses · Lost Babil (500,000 gil)'
              : editionMode === 'wiiware-2d'
                ? '• Classic FF I–VI bosses'
                : '• 4 Lunar Eidolons: Dualcast · Ragnarok · Shield · Ultima'}
          </text>
        </g>
      </svg>
    </div>
  );
}

import type { MoonPhaseId } from '../../types/guide';

interface MoonPhaseCycleSchematicProps {
  activePhase: MoonPhaseId;
  onSelectPhase: (phase: MoonPhaseId) => void;
}

export function MoonPhaseCycleSchematic({
  activePhase,
  onSelectPhase,
}: MoonPhaseCycleSchematicProps) {
  const nodes: {
    id: MoonPhaseId;
    title: string;
    up: string;
    down: string;
    heal: string;
    cx: number;
    cy: number;
    boxX: number;
    boxY: number;
  }[] = [
    {
      id: 'new',
      title: '1. NEW MOON',
      up: 'Skill +25%',
      down: 'White -25%',
      heal: 'Divine Heal: Curaga + Esuna',
      cx: 410,
      cy: 64,
      boxX: 280,
      boxY: 16,
    },
    {
      id: 'waxing',
      title: '2. WAXING MOON',
      up: 'White +25%',
      down: 'Black -25%',
      heal: 'Divine Heal: Curaja',
      cx: 690,
      cy: 168,
      boxX: 560,
      boxY: 120,
    },
    {
      id: 'full',
      title: '3. FULL MOON',
      up: 'Black +25%',
      down: 'Attack -25%',
      heal: 'Divine Heal: Curaga + Shell',
      cx: 410,
      cy: 272,
      boxX: 280,
      boxY: 224,
    },
    {
      id: 'waning',
      title: '4. WANING MOON',
      up: 'Attack +25%',
      down: 'Skill -25%',
      heal: 'Divine Heal: Curaga + Protect',
      cx: 130,
      cy: 168,
      boxX: 16,
      boxY: 120,
    },
  ];

  return (
    <div className="lunar-card overflow-hidden rounded-2xl p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-lunar)]">
            Interactive Verified Age of the Moon Dial
          </p>
          <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
            Click Any Moon Phase to Filter Rare Spawns &amp; Modifiers
          </h3>
        </div>
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
          Advances every 30m OR via Inn / Tent / Cottage
        </span>
      </div>

      <svg
        viewBox="0 0 836 332"
        className="h-auto w-full"
        role="group"
        aria-label="Interactive Age of the Moon 4-phase clockwise cycle dial: New Moon, Waxing Moon, Full Moon, Waning Moon"
      >
        <defs>
          <marker id="moon-cycle-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-baron)" />
          </marker>
        </defs>

        {/* Central observatory ring */}
        <circle
          cx="410"
          cy="168"
          r="66"
          fill="var(--surface-elevated)"
          stroke="var(--accent-lunar)"
          strokeWidth="1.6"
          strokeDasharray="4 4"
        />
        <text x="410" y="156" textAnchor="middle" className="svg-title" fontSize="11">
          LUNAR CYCLE
        </text>
        <text x="410" y="174" textAnchor="middle" className="svg-sub" fontSize="10">
          Tent / Inn → +1 Phase
        </text>
        <text x="410" y="189" textAnchor="middle" className="svg-sub" fontSize="9.5">
          Applies to Party &amp; Foes
        </text>

        {/* Clockwise transition arcs */}
        <path
          d="M 544 64 Q 650 64 680 116"
          fill="none"
          className="svg-baron-stroke"
          strokeWidth="2"
          markerEnd="url(#moon-cycle-arrow)"
        />
        <path
          d="M 680 218 Q 650 272 544 272"
          fill="none"
          className="svg-baron-stroke"
          strokeWidth="2"
          markerEnd="url(#moon-cycle-arrow)"
        />
        <path
          d="M 276 272 Q 170 272 140 218"
          fill="none"
          className="svg-baron-stroke"
          strokeWidth="2"
          markerEnd="url(#moon-cycle-arrow)"
        />
        <path
          d="M 140 116 Q 170 64 276 64"
          fill="none"
          className="svg-baron-stroke"
          strokeWidth="2"
          markerEnd="url(#moon-cycle-arrow)"
        />

        {/* Phase cards */}
        {nodes.map((node) => {
          const isSelected = activePhase === node.id;
          return (
            <g
              key={node.id}
              onClick={() => onSelectPhase(node.id)}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-pressed={isSelected}
              aria-label={`Select ${node.title}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectPhase(node.id);
                }
              }}
            >
              <rect
                x={node.boxX}
                y={node.boxY}
                width="260"
                height="96"
                rx="12"
                fill="var(--surface-card)"
                stroke={isSelected ? 'var(--accent-lunar)' : 'var(--border-strong)'}
                strokeWidth={isSelected ? '2.4' : '1.3'}
              />
              {/* Moon glyph */}
              <circle
                cx={node.boxX + 28}
                cy={node.boxY + 30}
                r="14"
                fill={node.id === 'full' ? 'var(--accent-amber)' : 'var(--surface-elevated)'}
                stroke="var(--accent-lunar)"
                strokeWidth="1.5"
              />
              {node.id === 'waxing' && (
                <path
                  d={`M ${node.boxX + 28} ${node.boxY + 16} A 14 14 0 0 1 ${node.boxX + 28} ${node.boxY + 44} Z`}
                  fill="var(--accent-amber)"
                />
              )}
              {node.id === 'waning' && (
                <path
                  d={`M ${node.boxX + 28} ${node.boxY + 16} A 14 14 0 0 0 ${node.boxX + 28} ${node.boxY + 44} Z`}
                  fill="var(--accent-amber)"
                />
              )}
              <text x={node.boxX + 52} y={node.boxY + 26} className="svg-label" fontSize="12.5" fontWeight="700">
                {node.title}
              </text>
              <text
                x={node.boxX + 52}
                y={node.boxY + 45}
                fill="var(--accent-success)"
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="700"
              >
                ▲ {node.up}
              </text>
              <text
                x={node.boxX + 150}
                y={node.boxY + 45}
                fill="var(--accent-danger)"
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="700"
              >
                ▼ {node.down}
              </text>
              <text x={node.boxX + 16} y={node.boxY + 69} className="svg-sub" fontSize="10.5">
                {node.heal}
              </text>
              <text
                x={node.boxX + 16}
                y={node.boxY + 86}
                fill={isSelected ? 'var(--accent-lunar)' : 'var(--ink-muted)'}
                fontSize="9.8"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="700"
              >
                {isSelected ? '● ACTIVE FILTER' : 'Click to inspect spawns'}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

import { useEffect, useState } from 'react';
import {
  ADAMANTITE_3D_SPOTS,
  BRONZE_TAIL_SPOTS,
  LUSTFUL_LALI_HO_SPOTS,
  MOON_COMMAND_CLASSIFICATION,
  MOON_PHASES,
  MOON_RARE_SPAWNS,
  SMALL_TAIL_SPOTS,
  TAIL_DROP_RATES_2D,
  TAIL_TRADES,
} from '../../data/moonTailsData';
import type { EditionMode, MoonPhaseId } from '../../types/guide';
import { MoonPhaseCycleSchematic } from '../svg/MoonPhaseCycleSchematic';
import { SpoilerText } from '../ui/SpoilerText';

interface MoonTailsViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  editionMode: EditionMode;
  spoilerSafe: boolean;
  activeMoonPreview: MoonPhaseId;
  onSelectMoonPreview: (phase: MoonPhaseId) => void;
  focusedId?: string | null;
}

type SubTab = 'moon' | 'tails' | 'small-tails' | 'lali-ho' | 'adamantite';

export function MoonTailsView({
  checked,
  onToggle,
  editionMode,
  spoilerSafe,
  activeMoonPreview,
  onSelectMoonPreview,
  focusedId,
}: MoonTailsViewProps) {
  const [subTab, setSubTab] = useState<SubTab>('moon');
  const is3d = editionMode === 'remake-3d';

  useEffect(() => {
    if (!focusedId) return;
    if (TAIL_TRADES.some((t) => t.id === focusedId)) {
      setSubTab('tails');
    } else if (SMALL_TAIL_SPOTS.some((s) => s.id === focusedId)) {
      setSubTab('small-tails');
    } else if (LUSTFUL_LALI_HO_SPOTS.some((l) => l.id === focusedId)) {
      setSubTab('lali-ho');
    } else if (ADAMANTITE_3D_SPOTS.some((a) => a.id === focusedId)) {
      setSubTab('adamantite');
    } else if (MOON_PHASES.some((p) => p.id === focusedId)) {
      setSubTab('moon');
      onSelectMoonPreview(focusedId as MoonPhaseId);
    } else {
      const spawn = MOON_RARE_SPAWNS.find((s) => s.id === focusedId);
      if (spawn) {
        setSubTab('moon');
        onSelectMoonPreview(spawn.moonPhase);
      }
    }
    const timer = window.setTimeout(() => {
      document.getElementById(focusedId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusedId, onSelectMoonPreview]);

  const activePhaseObj = MOON_PHASES.find((p) => p.id === activeMoonPreview) ?? MOON_PHASES[0];
  const filteredSpawns = MOON_RARE_SPAWNS.filter(
    (s) => s.moonPhase === activeMoonPreview && (is3d ? s.appliesTo === 'both' : true),
  );

  return (
    <div className="space-y-5">
      <div className="lunar-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-lunar)]">
          Age of the Moon, Rare Spawns &amp; Collectors
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Moon Phases, 11 Tails, 21 Small Tails, 8 Lustful Lali-Hos &amp; Adamantite
        </h1>
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            { id: 'moon', label: 'Moon Phases & Rare Spawns' },
            { id: 'tails', label: `11 Tail Collector Trades (${TAIL_TRADES.filter((t) => checked[t.id]).length}/11)` },
            { id: 'small-tails', label: `21 Small Tails (${SMALL_TAIL_SPOTS.filter((t) => checked[t.id]).length}/21)` },
            { id: 'lali-ho', label: `8 Lustful Lali-Hos (${LUSTFUL_LALI_HO_SPOTS.filter((l) => checked[l.id]).length}/8)` },
            { id: 'adamantite', label: 'Adamantite & Bronze/Silver Tails' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={subTab === tab.id}
              onClick={() => setSubTab(tab.id as SubTab)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                subTab === tab.id
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {subTab === 'moon' && (
        <div className="space-y-5">
          <MoonPhaseCycleSchematic
            activePhase={activeMoonPreview}
            onSelectPhase={onSelectMoonPreview}
          />

          <div className="grid gap-4 lg:grid-cols-2">
            <div className="lunar-card rounded-2xl p-5">
              <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                {activePhaseObj.name} — Modifiers &amp; Strategy
              </h2>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
                {[
                  { label: 'Attack / Kick', val: activePhaseObj.attackMod },
                  { label: 'Skill', val: activePhaseObj.skillMod },
                  { label: 'White Magic', val: activePhaseObj.whiteMagicMod },
                  { label: 'Black Magic', val: activePhaseObj.blackMagicMod },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-2.5 text-center"
                  >
                    <p className="text-[10px] uppercase text-[var(--ink-muted)]">{m.label}</p>
                    <p
                      className={`mt-1 font-mono text-sm font-bold ${
                        m.val === '+25%'
                          ? 'text-[var(--accent-success)]'
                          : m.val === '-25%'
                            ? 'text-[var(--accent-danger)]'
                            : 'text-[var(--ink-primary)]'
                      }`}
                    >
                      {m.val}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs text-[var(--ink-secondary)]">
                <strong className="text-[var(--ink-primary)]">Divine Heal:</strong>{' '}
                {activePhaseObj.divineHealEffect}
              </p>
              <p className="mt-2 text-xs text-[var(--ink-secondary)]">
                <SpoilerText text={activePhaseObj.tacticalSummary} spoilerSafe={spoilerSafe} />
              </p>
              <div className="mt-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3 text-xs">
                <p className="font-semibold text-[var(--ink-primary)]">Command Classifications</p>
                <p className="mt-1 text-[var(--ink-secondary)]">
                  <strong>Skill (+25% New / -25% Waning):</strong>{' '}
                  {MOON_COMMAND_CLASSIFICATION.skill.join(', ')}
                </p>
                <p className="mt-1 text-[var(--ink-secondary)]">
                  <strong>Attack (+25% Waning / -25% Full):</strong>{' '}
                  {MOON_COMMAND_CLASSIFICATION.attack.join(', ')}
                </p>
                <p className="mt-1 text-[var(--ink-secondary)]">
                  <strong>Unaffected by Moon Phase:</strong>{' '}
                  {MOON_COMMAND_CLASSIFICATION.immune.join(', ')}
                </p>
              </div>
            </div>

            <div className="lunar-card rounded-2xl p-5">
              <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                {activePhaseObj.name} Exclusive Rare Spawns ({filteredSpawns.length})
              </h2>
              <div className="mt-3 space-y-2.5">
                {filteredSpawns.map((spawn) => (
                  <div
                    key={spawn.id}
                    id={spawn.id}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[var(--ink-primary)]">{spawn.enemyName}</span>
                      <span className="font-mono font-semibold text-[var(--accent-amber)]">
                        {spawn.dropName}
                      </span>
                    </div>
                    <p className="mt-1 text-[var(--ink-secondary)]">
                      <strong>Tale:</strong> {spawn.taleLocation} ·{' '}
                      <strong>The Crystals:</strong> {spawn.crystalsLocation}
                    </p>
                    {spawn.note && (
                      <p className="mt-1 text-[11px] text-[var(--accent-baron)]">{spawn.note}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {subTab === 'tails' && (
        <div className="space-y-3">
          <div className="lunar-callout-amber rounded-xl p-3.5 text-xs text-[var(--ink-primary)]">
            <strong>Common Mistake to Avoid:</strong> Unlike Final Fantasy IV, trading the{' '}
            <strong>Pink Tail</strong> gives <strong>Pink Armor</strong> (not Adamant Armor).
            Adamant Armor requires <strong>3× Adamantite</strong> from Tradingway in{' '}
            <strong>???</strong>. Tip for 3D achievement hunters: keep{' '}
            <strong>7 Small Tails unspent</strong> until <strong>???</strong> opens after the
            Subterrane, return to Earth via the True Moon Float Crystal, save at Cave of Eblan,
            trade 7 Small Tails for each colored tail, teleport to <strong>???</strong> to unlock
            each achievement, and reload (only Pink Tail must be farmed from Flan Princess on
            Subterrane B5 SE during Full Moon).
          </div>
          <div className="lunar-card rounded-2xl p-4 text-xs">
            <h2 className="font-display text-sm font-bold text-[var(--ink-primary)]">
              PSP (2D) Tail-Drop &amp; Rare Band Slot Odds
            </h2>
            <p className="mt-1 text-[var(--ink-secondary)]">
              {TAIL_DROP_RATES_2D.triggerFormula} {TAIL_DROP_RATES_2D.slotModifierFormula}
            </p>
            <div className="mt-2.5 overflow-x-auto">
              <table className="w-full border-collapse text-left font-mono text-[11px]">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] text-[var(--ink-muted)]">
                    <th className="py-1.5 pr-3">Setup</th>
                    <th className="py-1.5 pr-3">Slot 1</th>
                    <th className="py-1.5 pr-3">Slot 2</th>
                    <th className="py-1.5 pr-3">Slot 3</th>
                    <th className="py-1.5">Slot 4 (Rare Tail)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)] text-[var(--ink-secondary)]">
                  {TAIL_DROP_RATES_2D.rows.map((row) => (
                    <tr key={row.setup}>
                      <td className="py-1.5 pr-3 font-sans font-semibold text-[var(--ink-primary)]">
                        {row.setup}
                      </td>
                      <td className="py-1.5 pr-3">{row.slot1}</td>
                      <td className="py-1.5 pr-3">{row.slot2}</td>
                      <td className="py-1.5 pr-3">{row.slot3}</td>
                      <td className="py-1.5 font-semibold text-[var(--accent-amber)]">
                        {row.slot4}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {TAIL_TRADES.map((tail) => (
              <label
                key={tail.id}
                id={tail.id}
                className="lunar-card flex cursor-pointer items-start gap-3 rounded-2xl p-4 text-xs"
              >
                <input
                  type="checkbox"
                  checked={checked[tail.id] === true}
                  onChange={() => onToggle(tail.id)}
                  className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent-lunar)]"
                />
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-[var(--ink-primary)]">
                      {tail.tailName} → {is3d ? tail.reward3d : tail.reward2d}
                    </span>
                    <span className="lunar-badge-purple rounded px-2 py-0.5 font-mono text-[10px] uppercase">
                      {tail.moonPhase === 'any' ? '14 Small Tails' : `${tail.moonPhase} Moon`}
                    </span>
                  </div>
                  <p className="text-[var(--ink-secondary)]">
                    <strong>Source:</strong> {tail.sourceEnemy} · <strong>Effect:</strong>{' '}
                    {tail.effect}
                  </p>
                  <p className="text-[var(--ink-secondary)]">
                    <strong>Tale:</strong> {tail.taleLocation} · <strong>Crystals:</strong>{' '}
                    {tail.crystalsLocation}
                  </p>
                  {tail.altAcquisition && (
                    <p className="text-[11px] text-[var(--accent-baron)]">
                      Alt: {tail.altAcquisition}
                    </p>
                  )}
                  {tail.achievementTitle && is3d && (
                    <p className="font-mono text-[10px] text-[var(--accent-success)]">
                      Achievement: {tail.achievementTitle}
                    </p>
                  )}
                </div>
              </label>
            ))}
          </div>
        </div>
      )}

      {subTab === 'small-tails' && (
        <div className="lunar-card rounded-2xl p-5">
          <p className="mb-3 text-xs text-[var(--ink-secondary)]">
            Collect all <strong>21 fixed Small Tails</strong> during Earth Gathering in{' '}
            <em>The Crystals</em>. Trade <strong>14</strong> to the Cave of Eblan apprentice for the{' '}
            <strong>Rainbow Tail</strong> (only source of Limit Ring!), leaving <strong>7</strong>{' '}
            for one colored Tail (recommended: <strong>Green Tail → Rare Band</strong>).
          </p>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {SMALL_TAIL_SPOTS.map((spot) => (
              <label
                key={spot.id}
                id={spot.id}
                className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3 text-xs"
              >
                <input
                  type="checkbox"
                  checked={checked[spot.id] === true}
                  onChange={() => onToggle(spot.id)}
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[var(--accent-lunar)]"
                />
                <div>
                  <p className="font-semibold text-[var(--ink-primary)]">
                    #{spot.index} · {spot.region}
                  </p>
                  <p className="text-[11px] text-[var(--ink-secondary)]">{spot.exactSpot}</p>
                  {spot.requirement && (
                    <p className="mt-0.5 font-mono text-[10px] text-[var(--accent-amber)]">
                      {spot.requirement}
                    </p>
                  )}
                </div>
              </label>
            ))}
          </div>
        </div>
      )}

      {subTab === 'lali-ho' && (
        <div className="lunar-card rounded-2xl p-5">
          <p className="mb-3 text-xs text-[var(--ink-secondary)]">
            Collect all <strong>8 Lustful Lali-Ho magazines</strong> (one per male-led/final Tale;
            absent from Rydia&apos;s and Porom&apos;s Tales) for the secret{' '}
            <strong>I Read It for the Articles</strong> achievement (and 2D Developers&apos; Office
            Discovery Book trades). Save after picking each up!
          </p>
          <div className="grid gap-3 md:grid-cols-2">
            {LUSTFUL_LALI_HO_SPOTS.map((llh) => (
              <label
                key={llh.id}
                id={llh.id}
                className="flex cursor-pointer items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3.5 text-xs"
              >
                <input
                  type="checkbox"
                  checked={checked[llh.id] === true}
                  onChange={() => onToggle(llh.id)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--accent-lunar)]"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-[var(--ink-primary)]">
                      #{llh.index} · {llh.taleLabel}
                    </span>
                    {llh.missable && (
                      <span className="lunar-badge-danger rounded px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase">
                        PERMANENTLY MISSABLE
                      </span>
                    )}
                  </div>
                  <p className="mt-1 font-semibold text-[var(--accent-baron)]">{llh.location}</p>
                  <p className="mt-0.5 text-[var(--ink-secondary)]">{llh.howToGet}</p>
                </div>
              </label>
            ))}
          </div>
        </div>
      )}

      {subTab === 'adamantite' && (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="lunar-card rounded-2xl p-5">
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              Adamantite Ore &amp; Tradingway (<strong>???</strong>)
            </h2>
            <p className="mt-1 text-xs text-[var(--ink-secondary)]">
              In 2D and 3D, Tradingway in <strong>???</strong> takes 3 Adamantite for Adamant Armor,
              2 each for Adamant Helm and Adamant Shield, and 1 for Adamant Gloves. Win Adamantite
              in 2D Challenge Dungeons before starting <em>The Crystals</em>, or collect it from
              these 10 spots in 3D.
            </p>
            <div className="mt-3 space-y-2">
              {ADAMANTITE_3D_SPOTS.map((spot) => (
                <label
                  key={spot.id}
                  id={spot.id}
                  className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-2.5 text-xs"
                >
                  <input
                    type="checkbox"
                    checked={checked[spot.id] === true}
                    onChange={() => onToggle(spot.id)}
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[var(--accent-lunar)]"
                  />
                  <div>
                    <span className="font-semibold text-[var(--ink-primary)]">
                      {spot.taleLabel}:
                    </span>{' '}
                    <span className="text-[var(--ink-secondary)]">{spot.location}</span>
                    {spot.note && (
                      <span className="ml-1 font-mono text-[10px] text-[var(--accent-amber)]">
                        ({spot.note})
                      </span>
                    )}
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="lunar-card rounded-2xl p-5">
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              Edward&apos;s Tale: Bronze &amp; Silver → Gold Tail
            </h2>
            <p className="mt-1 text-xs text-[var(--ink-secondary)]">
              Underground Waterway trader exchanges <strong>5 Bronze → 1 Silver</strong> and{' '}
              <strong>5 Silver → 1 Gold Tail</strong> (repeatable). Fixed pickups give 10 Bronze + 2
              Silver — farm just 5 more Bronze (or 1 Silver) from Alligator, Ettin Snake, Gigas
              Gator, Hundlegs, Hydra, or Sand Worm for an early <strong>Gil Band V2</strong>!
            </p>
            <ul className="mt-3 space-y-1.5 text-xs text-[var(--ink-secondary)]">
              {BRONZE_TAIL_SPOTS.map((b, i) => (
                <li
                  key={b.id}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-2"
                >
                  <strong className="font-mono text-[var(--accent-amber)]">#{i + 1}</strong>{' '}
                  {b.location}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

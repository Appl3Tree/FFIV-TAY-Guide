import { useEffect, useMemo, useState } from 'react';
import { TALE_META } from '../../data/guideMeta';
import { WALKTHROUGH_STOPS } from '../../data/walkthroughData';
import type { BestiaryEntry, EditionMode, GuideMode, TaleId } from '../../types/guide';
import { SpoilerText } from '../ui/SpoilerText';

interface WalkthroughViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  editionMode: EditionMode;
  guideMode: GuideMode;
  spoilerSafe: boolean;
  activeTaleFilter: TaleId | 'all';
  showOnlyMissables: boolean;
  onSetTaleFilter: (tale: TaleId | 'all') => void;
  onSetShowOnlyMissables: (val: boolean) => void;
  onVisitStop: (stopId: string) => void;
  focusedId?: string | null;
}

export function WalkthroughView({
  checked,
  onToggle,
  editionMode,
  guideMode,
  spoilerSafe,
  activeTaleFilter,
  showOnlyMissables,
  onSetTaleFilter,
  onSetShowOnlyMissables,
  onVisitStop,
  focusedId,
}: WalkthroughViewProps) {
  const [expandedEnemies, setExpandedEnemies] = useState<Record<string, boolean>>({});
  const [expandedShops, setExpandedShops] = useState<Record<string, boolean>>({});
  const [bestiaryMap, setBestiaryMap] = useState<Record<string, BestiaryEntry> | null>(null);
  const [loadingBestiary, setLoadingBestiary] = useState(false);

  const visibleStops = useMemo(() => {
    return WALKTHROUGH_STOPS.filter((stop) => {
      if (activeTaleFilter !== 'all' && stop.taleId !== activeTaleFilter) return false;
      if (showOnlyMissables) {
        const hasMissablePickup = stop.pickups.some((p) => p.missable);
        if (!stop.cutoffWarning && !hasMissablePickup) return false;
      }
      if (guideMode === 'story' && stop.storyModeEssential === false) {
        // Still show if it contains a permanent missable cutoff!
        return Boolean(stop.cutoffWarning || stop.pickups.some((p) => p.missable));
      }
      return true;
    });
  }, [activeTaleFilter, showOnlyMissables, guideMode]);

  const ENEMY_SPOILER_ALIASES: Record<string, string> = {
    'Dark Kain': 'Kain?',
    'The Creator': 'Final Boss',
    Maenad: 'Mysterious Girl',
    'Dark Knight Cecil': 'Dark Knight',
  };

  useEffect(() => {
    if (!focusedId) return;
    const matchingTale = TALE_META.find((t) => t.id === focusedId);
    if (matchingTale) {
      onSetTaleFilter(matchingTale.id);
      if (showOnlyMissables) onSetShowOnlyMissables(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const matchStop = WALKTHROUGH_STOPS.find(
      (s) => s.id === focusedId || s.pickups.some((p) => p.id === focusedId),
    );
    if (matchStop) {
      if (activeTaleFilter !== 'all' && activeTaleFilter !== matchStop.taleId) {
        onSetTaleFilter('all');
      }
      if (showOnlyMissables) {
        onSetShowOnlyMissables(false);
      }
    }
    const timer = window.setTimeout(() => {
      const el = document.getElementById(focusedId);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [focusedId, activeTaleFilter, showOnlyMissables, onSetTaleFilter, onSetShowOnlyMissables]);

  const handleToggleEnemy = async (key: string) => {
    setExpandedEnemies((prev) => ({ ...prev, [key]: !prev[key] }));
    if (!bestiaryMap && !loadingBestiary) {
      setLoadingBestiary(true);
      try {
        const mod = await import('../../data/encyclopediaData');
        const map: Record<string, BestiaryEntry> = {};
        for (const entry of mod.BESTIARY_ENTRIES) {
          map[entry.name] = entry;
        }
        setBestiaryMap(map);
      } finally {
        setLoadingBestiary(false);
      }
    }
  };

  return (
    <div className="space-y-5">
      {/* Tale Filter Bar */}
      <div className="lunar-card rounded-2xl p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-lunar)]">
              Side-by-Side 100% Companion
            </p>
            <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              10-Tale Walkthrough (Inline Enemies, Shops &amp; Cutoffs)
            </h1>
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-secondary)]">
            <input
              type="checkbox"
              checked={showOnlyMissables}
              onChange={(e) => onSetShowOnlyMissables(e.target.checked)}
              className="accent-[var(--accent-amber)]"
            />
            <span>Show Missable / Cutoff Stops Only</span>
          </label>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Filter walkthrough by Tale">
          <button
            type="button"
            onClick={() => onSetTaleFilter('all')}
            aria-pressed={activeTaleFilter === 'all'}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
              activeTaleFilter === 'all'
                ? 'tab-pill-active'
                : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
            }`}
          >
            All 10 Tales ({WALKTHROUGH_STOPS.length})
          </button>
          {TALE_META.map((tale) => (
            <button
              key={tale.id}
              type="button"
              onClick={() => onSetTaleFilter(tale.id)}
              aria-pressed={activeTaleFilter === tale.id}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                activeTaleFilter === tale.id
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
              }`}
            >
              {tale.order}. {spoilerSafe && tale.id === 'kain' ? 'Hooded Man' : tale.shortLabel}
            </button>
          ))}
        </div>
      </div>

      {/* Stops List */}
      <div className="space-y-4">
        {visibleStops.map((stop) => {
          const isDone = checked[stop.id] === true;
          const displayTitle =
            spoilerSafe && stop.spoilerTitle ? stop.spoilerTitle : stop.title;
          const edNote =
            editionMode === 'remake-3d'
              ? stop.editionDelta?.remake3d
              : editionMode === 'wiiware-2d' && stop.editionDelta?.wiiware2d
                ? stop.editionDelta.wiiware2d
                : stop.editionDelta?.psp2d;

          return (
            <article
              key={stop.id}
              id={stop.id}
              onClick={() => onVisitStop(stop.id)}
              className={`lunar-card rounded-2xl p-5 transition ${
                isDone ? 'opacity-85' : ''
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id={`chk-${stop.id}`}
                    checked={isDone}
                    onChange={() => onToggle(stop.id)}
                    aria-label={`Mark ${displayTitle} complete`}
                    className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[var(--accent-lunar)]"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[var(--accent-baron)]">
                        STOP {stop.order} · {stop.taleLabel}
                      </span>
                      <span className="rounded-md bg-[var(--surface-elevated)] px-2 py-0.5 text-[11px] text-[var(--ink-secondary)]">
                        {stop.area}
                      </span>
                      {stop.moonTip && (
                        <span className="lunar-badge-purple rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold">
                          ☽ {stop.moonTip}
                        </span>
                      )}
                    </div>
                    <h2 className="mt-1 font-display text-lg font-bold text-[var(--ink-primary)]">
                      <SpoilerText text={displayTitle} spoilerSafe={spoilerSafe} />
                    </h2>
                  </div>
                </div>
              </div>

              {/* Point-of-no-return cutoff banner — NEVER hidden by spoiler mode */}
              {stop.cutoffWarning && (
                <div className="lunar-callout-danger mt-3 rounded-xl px-3.5 py-2.5 text-xs text-[var(--ink-primary)]">
                  <strong className="font-mono uppercase tracking-wider text-[var(--accent-danger)]">
                    Point of No Return / Permanent Missable:{' '}
                  </strong>
                  <SpoilerText text={stop.cutoffWarning} spoilerSafe={spoilerSafe} />
                </div>
              )}

              {/* Active Edition Delta Banner */}
              {edNote && (
                <div className="lunar-callout-baron mt-3 rounded-xl px-3.5 py-2 text-xs text-[var(--ink-secondary)]">
                  <strong className="font-mono uppercase text-[var(--accent-baron)]">
                    {editionMode === 'remake-3d'
                      ? '3D Remake Note: '
                      : editionMode === 'wiiware-2d'
                        ? '2D WiiWare Note: '
                        : '2D PSP Complete Note: '}
                  </strong>
                  <SpoilerText text={edNote} spoilerSafe={spoilerSafe} />
                </div>
              )}

              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                <SpoilerText text={stop.summary} spoilerSafe={spoilerSafe} />
              </p>

              {/* Step-by-step instructions */}
              <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-[var(--ink-primary)]">
                {stop.steps.map((step, i) => (
                  <li key={i} className="leading-relaxed">
                    <SpoilerText text={step} spoilerSafe={spoilerSafe} />
                  </li>
                ))}
              </ol>

              {/* Inline Trackable Pickups right at the spot */}
              {stop.pickups.length > 0 && (
                <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3.5">
                  <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-amber)]">
                    Check Off Here ({stop.pickups.filter((p) => checked[p.id]).length}/
                    {stop.pickups.length})
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {stop.pickups.map((pickup) => {
                      const pDone = checked[pickup.id] === true;
                      return (
                        <label
                          key={pickup.id}
                          id={pickup.id}
                          className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] p-2.5 text-xs transition hover:border-[var(--accent-lunar)]"
                        >
                          <input
                            type="checkbox"
                            checked={pDone}
                            onChange={() => onToggle(pickup.id)}
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[var(--accent-lunar)]"
                          />
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-semibold text-[var(--ink-primary)]">
                                <SpoilerText text={pickup.name} spoilerSafe={spoilerSafe} />
                              </span>
                              {pickup.missable && (
                                <span className="lunar-badge-danger rounded px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase">
                                  MISSABLE
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 text-[11px] text-[var(--ink-secondary)]">
                              <SpoilerText text={pickup.location} spoilerSafe={spoilerSafe} />
                            </p>
                            {pickup.editionNote && (
                              <p className="mt-0.5 font-mono text-[10px] text-[var(--accent-baron)]">
                                {pickup.editionNote}
                              </p>
                            )}
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Inline Boss Guide */}
              {stop.boss && (
                <div className="lunar-callout-lunar mt-4 rounded-xl p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
                      ⚔ Boss Guide:{' '}
                      {spoilerSafe && stop.boss.spoilerAlias ? (
                        <SpoilerText
                          text={`[[SPOILER:${stop.boss.spoilerAlias}|${stop.boss.name}]]`}
                          spoilerSafe={spoilerSafe}
                        />
                      ) : (
                        stop.boss.name
                      )}
                    </h3>
                    <span className="font-mono text-[11px] font-semibold text-[var(--accent-amber)]">
                      <SpoilerText text={stop.boss.hpNote} spoilerSafe={spoilerSafe} />
                    </span>
                  </div>
                  <div className="mt-2 grid gap-2 text-xs text-[var(--ink-secondary)] sm:grid-cols-2">
                    <p>
                      <strong className="text-[var(--ink-primary)]">Weaknesses:</strong>{' '}
                      <SpoilerText text={stop.boss.weaknesses} spoilerSafe={spoilerSafe} />
                    </p>
                    <p>
                      <strong className="text-[var(--ink-primary)]">Moon Phase:</strong>{' '}
                      {stop.boss.moonAdvice}
                    </p>
                  </div>
                  {stop.boss.partyRequirement && (
                    <p className="lunar-callout-danger mt-2 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[var(--accent-danger)]">
                      Required Party: <SpoilerText text={stop.boss.partyRequirement} spoilerSafe={spoilerSafe} />
                    </p>
                  )}
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-[var(--ink-primary)]">
                    {stop.boss.strategy.map((line, i) => (
                      <li key={i}>
                        <SpoilerText text={line} spoilerSafe={spoilerSafe} />
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 font-mono text-[11px] text-[var(--accent-success)]">
                    Reward: <SpoilerText text={stop.boss.rewards} spoilerSafe={spoilerSafe} />
                  </p>
                </div>
              )}

              {/* Inline Collapsible Bestiary Pills (Zero Redirects!) */}
              {stop.inlineEnemies.length > 0 && (
                <div className="mt-4">
                  <p className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                    Inline Area Enemies (Click to Inspect Tactics &amp; Drops)
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {stop.inlineEnemies.map((enemyName) => {
                      const eKey = `${stop.id}::${enemyName}`;
                      const open = Boolean(expandedEnemies[eKey]);
                      const safeEnemyLabel =
                        spoilerSafe && ENEMY_SPOILER_ALIASES[enemyName]
                          ? ENEMY_SPOILER_ALIASES[enemyName]
                          : enemyName;
                      return (
                        <button
                          key={eKey}
                          type="button"
                          onClick={() => void handleToggleEnemy(eKey)}
                          aria-expanded={open}
                          className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                            open
                              ? 'lunar-card-active-lunar text-[var(--ink-primary)]'
                              : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                          }`}
                        >
                          {safeEnemyLabel} {open ? '▴' : '▾'}
                        </button>
                      );
                    })}
                  </div>

                  {/* Expanded inline Bestiary cards */}
                  {stop.inlineEnemies
                    .filter((enemyName) => expandedEnemies[`${stop.id}::${enemyName}`])
                    .map((enemyName) => {
                      const entry = bestiaryMap?.[enemyName];
                      const safeName =
                        entry && spoilerSafe && entry.spoilerAlias
                          ? `[[SPOILER:${entry.spoilerAlias}|${entry.name}]]`
                          : entry?.name ?? enemyName;
                      return (
                        <div
                          key={`card-${stop.id}-${enemyName}`}
                          className="mt-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-3 text-xs"
                        >
                          {!entry ? (
                            <p className="text-[var(--ink-muted)]">
                              {loadingBestiary ? 'Loading Bestiary data…' : `No entry for ${enemyName}.`}
                            </p>
                          ) : (
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-bold text-[var(--ink-primary)]">
                                  <SpoilerText text={safeName} spoilerSafe={spoilerSafe} />
                                </span>
                                <span className="font-mono text-[10px] text-[var(--accent-baron)]">
                                  {entry.category}
                                  {entry.moonPhase ? ` · ${entry.moonPhase.toUpperCase()} MOON` : ''}
                                </span>
                              </div>
                              <p className="text-[var(--ink-secondary)]">
                                <strong className="text-[var(--ink-primary)]">Weaknesses:</strong>{' '}
                                {entry.weaknesses} ·{' '}
                                <strong className="text-[var(--ink-primary)]">Drops/Steal:</strong>{' '}
                                <SpoilerText text={entry.dropsOrSteal} spoilerSafe={spoilerSafe} />
                              </p>
                              <p className="text-[var(--ink-secondary)]">
                                <strong className="text-[var(--ink-primary)]">Tactics:</strong>{' '}
                                <SpoilerText text={entry.tactics} spoilerSafe={spoilerSafe} />
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                </div>
              )}

              {/* Inline Collapsible Shops */}
              {stop.inlineShops && stop.inlineShops.length > 0 && (
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedShops((prev) => ({ ...prev, [stop.id]: !prev[stop.id] }))
                    }
                    aria-expanded={Boolean(expandedShops[stop.id])}
                    className="btn-secondary rounded-lg px-3 py-1.5 text-xs font-semibold"
                  >
                    {expandedShops[stop.id] ? 'Hide' : 'Show'} Inline Town / Floor Shops (
                    {stop.inlineShops.length})
                  </button>
                  {expandedShops[stop.id] && (
                    <div className="mt-2 grid gap-3 md:grid-cols-2">
                      {stop.inlineShops.map((shop) => (
                        <div
                          key={shop.shopName}
                          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3 text-xs"
                        >
                          <p className="font-bold text-[var(--ink-primary)]">{shop.shopName}</p>
                          <p className="text-[11px] text-[var(--ink-muted)]">{shop.location}</p>
                          <ul className="mt-2 space-y-1">
                            {shop.items.map((item) => (
                              <li
                                key={item.name}
                                className="lunar-divider-row flex items-center justify-between gap-2 pb-1 last:border-none"
                              >
                                <span className="text-[var(--ink-primary)]">
                                  {item.name}
                                  {item.note ? (
                                    <span className="ml-1 text-[var(--ink-muted)]">({item.note})</span>
                                  ) : null}
                                </span>
                                <span className="font-mono font-semibold text-[var(--accent-amber)]">
                                  {item.price}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

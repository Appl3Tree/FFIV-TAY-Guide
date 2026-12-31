import { useEffect, useState } from 'react';
import { CHALLENGE_DUNGEONS_2D, SUPERBOSSES } from '../../data/bandsEndgameData';
import type { EditionMode } from '../../types/guide';
import { TrueMoonDepthsSchematic } from '../svg/TrueMoonDepthsSchematic';
import { SpoilerText } from '../ui/SpoilerText';

interface EndgameViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  editionMode: EditionMode;
  spoilerSafe: boolean;
  focusedId?: string | null;
}

export function EndgameView({
  checked,
  onToggle,
  editionMode,
  spoilerSafe,
  focusedId,
}: EndgameViewProps) {
  const [showAllEditions, setShowAllEditions] = useState(false);
  const is3d = editionMode === 'remake-3d';
  const isPsp = editionMode === 'psp-2d';

  useEffect(() => {
    if (!focusedId) return;
    if (SUPERBOSSES.some((b) => b.id === focusedId)) {
      setShowAllEditions(true);
    }
    const timer = window.setTimeout(() => {
      document.getElementById(focusedId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusedId]);

  const bosses = SUPERBOSSES.filter((boss) => {
    if (showAllEditions) return true;
    if (boss.edition === 'both') return true;
    if (is3d) return boss.edition === '3d-only';
    if (editionMode === 'psp-2d') {
      return boss.edition === '2d-psp-only' || boss.edition === '2d-both';
    }
    return boss.edition === '2d-both';
  });

  return (
    <div className="space-y-5">
      <div className="lunar-card rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-lunar)]">
              Subterrane, Depths &amp; Postgame
            </p>
            <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              True Moon Superbosses, Lunar Eidolons &amp; Challenge Dungeons
            </h1>
            <p className="mt-1 text-xs text-[var(--ink-secondary)]">
              {is3d
                ? '3D Remake (13-floor Depths): Face 4 optional Lunar Eidolons for Dualcast, Ragnarok, Hero’s Shield and Ultima Weapon. Clearing the game unlocks New Game+ carrying over Levels, HP, MP and Dualcast.'
                : isPsp
                  ? '2D PSP Complete Collection (29F Depths): Battle retro FFI–VI bosses (Omega, Nova Dragon, Deathgaze, Ultima Weapon, Gilgamesh) plus PSP-exclusive 3-party Lost Babil (500,000 gil via Challengingway in ???).'
                  : '2D WiiWare (29F Depths): Battle retro FFI–VI bosses (Omega, Nova Dragon, Deathgaze, Ultima Weapon, Gilgamesh). Lost Babil is PSP-exclusive and absent on WiiWare.'}
            </p>
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-secondary)]">
            <input
              type="checkbox"
              checked={showAllEditions}
              onChange={(e) => setShowAllEditions(e.target.checked)}
              className="accent-[var(--accent-lunar)]"
            />
            <span>Show Both 3D &amp; 2D Superbosses</span>
          </label>
        </div>
      </div>

      {/* Bespoke Inline SVG #3 */}
      <TrueMoonDepthsSchematic editionMode={editionMode} spoilerSafe={spoilerSafe} />

      {/* Superboss Cards */}
      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
          Superbosses &amp; Endgame Fights ({bosses.length})
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {bosses.map((boss) => {
            const isDone = checked[boss.id] === true;
            const titleText =
              spoilerSafe && boss.spoilerAlias
                ? `[[SPOILER:${boss.spoilerAlias}|${boss.name}]]`
                : boss.name;
            return (
              <article key={boss.id} id={boss.id} className="lunar-card rounded-2xl p-4 text-xs">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={isDone}
                    onChange={() => onToggle(boss.id)}
                    aria-label={`Mark ${spoilerSafe && boss.spoilerAlias ? boss.spoilerAlias : boss.name} defeated`}
                    className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[var(--accent-lunar)]"
                  />
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
                        <SpoilerText text={titleText} spoilerSafe={spoilerSafe} />
                      </h3>
                      {boss.hpVerified && (
                        <span className="lunar-badge-purple rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                          {boss.hpVerified}
                        </span>
                      )}
                    </div>
                    <p className="font-mono text-[11px] text-[var(--accent-baron)]">
                      {boss.location} ·{' '}
                      {boss.edition === '3d-only'
                        ? '3D Remake Exclusive'
                        : boss.edition === '2d-psp-only'
                          ? '2D PSP Exclusive'
                          : boss.edition === '2d-both'
                            ? '2D PSP / WiiWare'
                            : 'All Versions'}
                    </p>
                    <p className="text-[var(--ink-secondary)]">
                      <strong className="text-[var(--ink-primary)]">How to Start:</strong>{' '}
                      <SpoilerText text={boss.unlockOrRequirement} spoilerSafe={spoilerSafe} />
                    </p>
                    <p className="text-[var(--ink-secondary)]">
                      <strong className="text-[var(--ink-primary)]">Recommended Party:</strong>{' '}
                      <SpoilerText text={boss.recommendedParty} spoilerSafe={spoilerSafe} />
                    </p>
                    <p className="text-[var(--ink-secondary)]">
                      <strong className="text-[var(--ink-primary)]">Moon Phase:</strong>{' '}
                      {boss.moonPhaseTip}
                    </p>
                    <ul className="list-disc space-y-1 pl-4 text-[var(--ink-primary)]">
                      {boss.keyMechanics.map((m, i) => (
                        <li key={i}>
                          <SpoilerText text={m} spoilerSafe={spoilerSafe} />
                        </li>
                      ))}
                    </ul>
                    <p className="font-mono text-[11px] font-semibold text-[var(--accent-success)]">
                      Reward: {boss.reward}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 2D Challenge Dungeons & 3D Replacements */}
      <section className="lunar-card rounded-2xl p-5">
        <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
          2D Challenge Dungeons &amp; Where Their Items Went in 3D
        </h2>
        <p className="mt-1 text-xs text-[var(--ink-secondary)]">
          On <strong>PSP</strong>, talk to Challengingway after finishing each of the nine character
          tales to enter its bonus dungeon. The Lunarians have two: win Proof of Courage in
          Hummingway Home, then visit Stone Face. <strong>WiiWare</strong> combines Ceodore’s and
          Kain’s tales, with only Kain’s dungeon. The <strong>3D Remake</strong> has no Challenge
          Dungeons. Look for their rewards in shops, fixed Adamantite spots and enemy drops instead.
        </p>
        <div className="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {CHALLENGE_DUNGEONS_2D.map((cd) => (
            <div
              key={cd.id}
              id={cd.id}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3 text-xs"
            >
              <p className="font-bold text-[var(--ink-primary)]">{cd.taleLabel}</p>
              <p className="mt-0.5 text-[11px] text-[var(--accent-baron)]">
                2D Access: {cd.location2d}
              </p>
              {cd.wiiwareNote && (
                <p className="mt-0.5 font-mono text-[10px] text-[var(--accent-amber)]">
                  WiiWare: {cd.wiiwareNote}
                </p>
              )}
              <p className="mt-1 text-[var(--ink-secondary)]">
                <strong>2D Highlights:</strong> {cd.keyRewards.join(', ')}
              </p>
              <p className="mt-1 text-[11px] text-[var(--ink-muted)]">
                <strong>3D Replacement:</strong> {cd.remake3dReplacement}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

import { EDITION_META, TALE_META } from '../../data/guideMeta';
import { WALKTHROUGH_STOPS } from '../../data/walkthroughData';
import type { ProgressSnapshot, TrueEndingGateStatus } from '../../lib/progressAndGate';
import type { EditionMode, GuideMode, NavTabId, TaleId } from '../../types/guide';
import { TenTalesConvergenceSchematic } from '../svg/TenTalesConvergenceSchematic';
import { SpoilerText } from '../ui/SpoilerText';

interface HubViewProps {
  progress: ProgressSnapshot;
  gates: TrueEndingGateStatus[];
  editionMode: EditionMode;
  guideMode: GuideMode;
  spoilerSafe: boolean;
  lastVisitedStopId?: string;
  onSetEdition: (edition: EditionMode) => void;
  onSetGuideMode: (mode: GuideMode) => void;
  onNavigate: (tab: NavTabId, targetId?: string) => void;
  onJumpToTale: (taleId: TaleId) => void;
}

export function HubView({
  progress,
  gates,
  editionMode,
  guideMode,
  spoilerSafe,
  lastVisitedStopId,
  onSetEdition,
  onSetGuideMode,
  onNavigate,
  onJumpToTale,
}: HubViewProps) {
  const ed = EDITION_META[editionMode];
  const matchedStop = lastVisitedStopId
    ? WALKTHROUGH_STOPS.find((s) => s.id === lastVisitedStopId)
    : undefined;
  const resumeStop = matchedStop ?? WALKTHROUGH_STOPS[0];
  const satisfiedGates = gates.filter((g) => g.satisfied).length;

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="lunar-hero relative overflow-hidden rounded-3xl p-6 md:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="lunar-badge-baron rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider">
                True Moon 100% Companion
              </span>
              <span className="lunar-badge-purple rounded-full px-3 py-1 font-mono text-[11px] font-semibold">
                {ed.shortLabel} · {ed.bestiaryTotal}
              </span>
            </div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl md:text-4xl">
              Final Fantasy IV: The After Years
            </h1>
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)] md:text-base">
              Walk through all <strong>10 Tales</strong> side by side with inline enemy tactics,
              Moon Phase rare spawns, non-lethal Eidolon recovery rules, all{' '}
              <strong>11 Tail Collector trades</strong>, <strong>21 Small Tails</strong>,{' '}
              <strong>8 Lustful Lali-Ho magazines</strong>, and every{' '}
              <strong>3D Lunar Eidolon</strong> &amp; <strong>2D Depths superboss</strong>.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('walkthrough', resumeStop.id)}
                className="btn-primary rounded-xl px-4 py-2.5 text-sm font-semibold"
              >
                {matchedStop ? `Resume: ${matchedStop.taleLabel}` : 'Start Tale 1: Ceodore'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('missables')}
                className="btn-secondary rounded-xl px-4 py-2.5 text-sm font-semibold"
              >
                Missables ({progress.missablesRemaining} left)
              </button>
              <button
                type="button"
                onClick={() => onNavigate('moon-tails')}
                className="btn-secondary rounded-xl px-4 py-2.5 text-sm font-semibold"
              >
                Moon Phases &amp; Tails
              </button>
            </div>
          </div>

          {/* Live Completion Telemetry Ring / Card */}
          <div className="lunar-card w-full shrink-0 rounded-2xl p-5 lg:w-72">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                Overall 100% Progress
              </span>
              <span className="font-mono text-2xl font-bold text-[var(--accent-lunar)]">
                {progress.percent}%
              </span>
            </div>
            <progress
              value={progress.percent}
              max={100}
              aria-label={`Overall 100% completion progress: ${progress.percent}%`}
              className="lunar-progress mt-2 h-2.5 w-full"
            />
            <p className="mt-2 font-mono text-xs text-[var(--ink-secondary)]">
              {progress.completed} / {progress.total} tracked milestones ({ed.shortLabel})
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[var(--border-subtle)] pt-3 text-xs">
              <div>
                <p className="text-[var(--ink-muted)]">Missables</p>
                <p className="font-mono font-bold text-[var(--accent-amber)]">
                  {progress.missablesCompleted}/{progress.missablesTotal}
                </p>
              </div>
              <div>
                <p className="text-[var(--ink-muted)]">Ending Gates</p>
                <p className="font-mono font-bold text-[var(--accent-success)]">
                  {satisfiedGates}/{gates.length}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Edition Lens & Playstyle Selector */}
      <section className="grid gap-4 lg:grid-cols-3">
        <div className="lunar-card rounded-2xl p-5 lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-baron)]">
                Active Edition Lens
              </p>
              <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                Tailor Mechanics, Floors &amp; Missables to Your Version
              </h2>
            </div>
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {(['remake-3d', 'psp-2d', 'wiiware-2d'] as EditionMode[]).map((mode) => {
              const info = EDITION_META[mode];
              const active = editionMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => onSetEdition(mode)}
                  aria-pressed={active}
                  className={`rounded-xl p-3 text-left transition ${
                    active
                      ? 'lunar-card-active-lunar'
                      : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <p className="text-sm font-bold text-[var(--ink-primary)]">{info.shortLabel}</p>
                  <p className="mt-0.5 text-[11px] text-[var(--ink-secondary)]">{info.platforms}</p>
                  <p className="mt-1.5 font-mono text-[10px] text-[var(--accent-baron)]">
                    {info.depthsFloors}
                  </p>
                </button>
              );
            })}
          </div>
          <div className="mt-3 grid gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3 text-xs text-[var(--ink-secondary)] sm:grid-cols-2">
            <div>
              <strong className="text-[var(--ink-primary)]">Endgame Superbosses:</strong>{' '}
              {ed.superbossSummary}
            </div>
            <div>
              <strong className="text-[var(--ink-primary)]">Challenge Dungeons:</strong>{' '}
              {ed.challengeDungeons}
            </div>
          </div>
        </div>

        <div className="lunar-card rounded-2xl p-5">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-amber)]">
            Guide Focus
          </p>
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            Playstyle Mode
          </h2>
          <p className="mt-1 text-xs text-[var(--ink-secondary)]">
            Story Mode streamlines side farming while <strong>never hiding</strong> permanent
            missables or True Ending survival checks.
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {(['completionist', 'story'] as GuideMode[]).map((gm) => (
              <button
                key={gm}
                type="button"
                onClick={() => onSetGuideMode(gm)}
                aria-pressed={guideMode === gm}
                className={`rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition ${
                  guideMode === gm
                    ? 'lunar-card-active-baron text-[var(--ink-primary)]'
                    : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
                }`}
              >
                {gm === 'completionist' ? '100% Perfect Game' : 'Story + Zero Missables'}
              </button>
            ))}
          </div>

          <div className="mt-4 space-y-1.5 border-t border-[var(--border-subtle)] pt-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              True Ending Survival Readiness
            </p>
            {gates.map((gate) => (
              <div key={gate.id} className="flex items-center justify-between gap-2 text-xs">
                <span className="truncate text-[var(--ink-secondary)]">
                  <SpoilerText text={gate.label} spoilerSafe={spoilerSafe} />
                </span>
                <span
                  className={`shrink-0 font-mono text-[10px] font-bold ${
                    gate.satisfied ? 'text-[var(--accent-success)]' : 'text-[var(--accent-amber)]'
                  }`}
                >
                  {gate.satisfied ? 'SECURED' : 'PENDING'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10 Tales Progress Grid */}
      <section className="lunar-card rounded-2xl p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-lunar)]">
              Chapter-by-Chapter Telemetry
            </p>
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              All 10 Playable Tales
            </h2>
          </div>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            Click any Tale to open its walkthrough
          </span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {TALE_META.map((tale) => {
            const stat = progress.byTale[tale.id];
            const lead = spoilerSafe ? tale.lead : tale.spoilerLead ?? tale.lead;
            return (
              <button
                key={tale.id}
                type="button"
                onClick={() => onJumpToTale(tale.id)}
                className="group rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3 text-left transition hover:border-[var(--accent-lunar)]"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono text-[11px] font-bold text-[var(--accent-baron)]">
                    TALE {tale.order}
                  </span>
                  <span className="font-mono text-[11px] font-bold text-[var(--ink-primary)]">
                    {stat.percent}%
                  </span>
                </div>
                <p className="mt-1 font-display text-sm font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-lunar)]">
                  {spoilerSafe && tale.id === 'kain' ? 'Hooded Man' : tale.shortLabel}
                </p>
                <p className="truncate text-[11px] text-[var(--ink-secondary)]">{lead}</p>
                <progress
                  value={stat.percent}
                  max={100}
                  aria-label={`${tale.label} progress: ${stat.percent}%`}
                  className="lunar-progress lunar-progress-sm mt-2 h-1.5 w-full"
                />
                <p className="mt-1 font-mono text-[10px] text-[var(--ink-muted)]">
                  {stat.completed}/{stat.total} · {tale.bestiary3dCount} 3D foes
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Bespoke Interactive SVG #1 */}
      <TenTalesConvergenceSchematic
        spoilerSafe={spoilerSafe}
        editionMode={editionMode}
        onSelectTale={onJumpToTale}
      />
    </div>
  );
}

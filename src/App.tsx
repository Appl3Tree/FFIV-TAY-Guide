import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { EDITION_META, GUIDE_TITLE, NAV_TABS } from './data/guideMeta';
import { TRACKABLE_ITEMS } from './data/trackables';
import { useGuideProgress } from './hooks/useGuideProgress';
import { computeProgressSnapshot, evaluateTrueEndingGates } from './lib/progressAndGate';
import type { NavTabId, TaleId } from './types/guide';
import { AuthSyncModal } from './components/ui/AuthSyncModal';
import { CommandPalette } from './components/ui/CommandPalette';
import { SyncConflictModal } from './components/ui/SyncConflictModal';
import { HubView } from './components/views/HubView';
import { WalkthroughView } from './components/views/WalkthroughView';
import { MissablesView } from './components/views/MissablesView';
import { NotesView } from './components/views/NotesView';

// Lazy-loaded heavy data views → guaranteed 0 B cold-load on initial paint
const MoonTailsView = lazy(() =>
  import('./components/views/MoonTailsView').then((m) => ({ default: m.MoonTailsView })),
);
const BandsView = lazy(() =>
  import('./components/views/BandsView').then((m) => ({ default: m.BandsView })),
);
const EndgameView = lazy(() =>
  import('./components/views/EndgameView').then((m) => ({ default: m.EndgameView })),
);
const CodexView = lazy(() =>
  import('./components/views/CodexView').then((m) => ({ default: m.CodexView })),
);
const AchievementsView = lazy(() =>
  import('./components/views/AchievementsView').then((m) => ({ default: m.AchievementsView })),
);

const TRUE_ENDING_GATES = [
  {
    id: 'gate-mindflayer',
    label: 'Mindflayer Summon (Palom Lodestone B2)',
    requiredIds: ['miss-01'],
    alternateRequiredIds: ['eid-mindflayer'],
  },
  {
    id: 'gate-calca-brina',
    label: 'Calca & Brina Repaired (Rydia Agart B4)',
    requiredIds: ['miss-03'],
    alternateRequiredIds: ['pk-rydia-calca-brina'],
  },
  {
    id: 'gate-eblan-four',
    label: 'Eblan Four All Survived (2D Edge)',
    requiredIds: ['miss-04'],
    alternateRequiredIds: ['pk-edge-eblan-four'],
    appliesTo: '2d-only' as const,
  },
  {
    id: 'gate-earth-eidolons',
    label: 'Ramuh, Titan & Shiva Saved Without Killing Them',
    requiredIds: ['miss-08', 'miss-09'],
    alternateRequiredIds: ['eid-ramuh', 'eid-titan', 'eid-shiva'],
  },
  {
    id: 'gate-moon-eidolons',
    label: 'Rydia Active for Asura, Leviathan & Bahamut',
    requiredIds: ['miss-11', 'miss-14'],
    alternateRequiredIds: ['eid-asura', 'eid-leviathan', 'eid-bahamut'],
  },
  {
    id: 'gate-golbez-survival',
    label: 'True Ending: [[SPOILER:Man in Black|Golbez]] + Cecil + Rosa + Ceodore vs Dark Knight',
    requiredIds: ['miss-13'],
    alternateRequiredIds: ['pk-crystals-true-ending-gate'],
  },
];

export function App() {
  const guide = useGuideProgress();
  const [searchOpen, setSearchOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [focusSeq, setFocusSeq] = useState(0);
  const shellRef = useRef<HTMLDivElement | null>(null);
  const mobileCloseBtnRef = useRef<HTMLButtonElement | null>(null);
  const mobilePrevFocusRef = useRef<HTMLElement | null>(null);

  const isAnyModalOpen = searchOpen || authOpen || Boolean(guide.conflict) || mobileMenuOpen;

  // Password-manager-safe modal background isolation via native inert
  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;
    shell.inert = isAnyModalOpen;
    return () => {
      shell.inert = false;
    };
  }, [isAnyModalOpen]);

  // Auto-close mobile drawer on tablet portrait -> landscape rotation so shellRef.inert never sticks
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileMenuOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Mobile drawer Escape key & focus management
  useEffect(() => {
    if (!mobileMenuOpen) return;
    mobilePrevFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusTimer = window.setTimeout(() => mobileCloseBtnRef.current?.focus(), 20);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      window.setTimeout(() => mobilePrevFocusRef.current?.focus(), 0);
    };
  }, [mobileMenuOpen]);

  // Global Ctrl/Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const progress = useMemo(
    () =>
      computeProgressSnapshot(
        TRACKABLE_ITEMS,
        guide.state.checked,
        guide.state.preferences.editionMode,
      ),
    [guide.state.checked, guide.state.preferences.editionMode],
  );

  const gates = useMemo(
    () =>
      evaluateTrueEndingGates(
        guide.state.checked,
        guide.state.preferences.editionMode,
        TRUE_ENDING_GATES,
      ),
    [guide.state.checked, guide.state.preferences.editionMode],
  );

  const { setActiveTab, setActiveTaleFilter } = guide;

  const handleNavigate = useCallback(
    (tab: NavTabId, targetId?: string) => {
      setActiveTab(tab);
      setMobileMenuOpen(false);
      setFocusedId(targetId ?? null);
      if (targetId) setFocusSeq((s) => s + 1);
      if (!targetId) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [setActiveTab],
  );

  const handleClearFocus = useCallback(() => setFocusedId(null), []);

  const handleJumpToTale = useCallback(
    (taleId: TaleId) => {
      setActiveTaleFilter(taleId);
      setActiveTab('walkthrough');
      setFocusedId(null);
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [setActiveTaleFilter, setActiveTab],
  );

  const activeEdition = EDITION_META[guide.state.preferences.editionMode];

  return (
    <div className="min-h-screen bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
      {/* Main interactive shell — becomes inert while modals or mobile drawer are open */}
      <div ref={shellRef} className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="lunar-skip-link sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:px-3 focus:py-2 focus:text-xs focus:font-bold"
        >
          Skip to main content
        </a>

        {/* Top Lunar Observatory Header */}
        <header className="lunar-topbar sticky top-0 z-30 border-b border-[var(--border-subtle)] backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-3 sm:px-4">
            <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="btn-secondary shrink-0 rounded-xl px-2.5 py-2 text-xs font-semibold lg:hidden"
                aria-label="Open navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                ☰
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('hub')}
                className="flex min-w-0 items-center gap-2 text-left sm:gap-2.5"
              >
                <span className="lunar-icon-badge flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-display text-base font-bold sm:h-9 sm:w-9 sm:text-lg">
                  ☽
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-xs font-bold leading-tight text-[var(--ink-primary)] sm:text-base">
                    <span className="sm:hidden">FFIV: After Years</span>
                    <span className="hidden sm:inline">{GUIDE_TITLE}</span>
                  </p>
                  <p className="truncate font-mono text-[10px] text-[var(--ink-muted)]">
                    {activeEdition.shortLabel} · {progress.percent}% · {progress.missablesRemaining} Missables
                  </p>
                </div>
              </button>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="btn-secondary flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold sm:px-3"
                aria-label="Open global search (Ctrl+K)"
              >
                <span className="hidden sm:inline">Search</span>
                <span className="sm:hidden">🔍</span>
                <kbd className="hidden rounded border border-[var(--border-subtle)] bg-[var(--surface-canvas)] px-1.5 py-0.5 font-mono text-[10px] sm:inline">
                  ⌘K
                </kbd>
              </button>

              <button
                type="button"
                onClick={() => guide.setSpoilerSafe(!guide.state.preferences.spoilerSafe)}
                aria-pressed={guide.state.preferences.spoilerSafe}
                className={`hidden rounded-xl px-3 py-2 text-xs font-semibold sm:inline-flex ${
                  guide.state.preferences.spoilerSafe
                    ? 'lunar-badge-purple'
                    : 'btn-secondary'
                }`}
              >
                {guide.state.preferences.spoilerSafe ? 'Spoiler-Safe: ON' : 'Spoilers: Visible'}
              </button>

              <button
                type="button"
                onClick={guide.toggleTheme}
                className="btn-secondary rounded-xl px-2.5 py-2 text-xs font-semibold"
                aria-label={`Switch to ${guide.state.preferences.theme === 'dark' ? 'light' : 'dark'} theme`}
              >
                {guide.state.preferences.theme === 'dark' ? '☀' : '☾'}
              </button>

              <button
                type="button"
                onClick={() => setAuthOpen(true)}
                className="btn-primary rounded-xl px-3 py-2 text-xs font-semibold"
              >
                Account
              </button>
            </div>
          </div>

        </header>

        {/* Desktop Horizontal Navigation Bar — scrolls naturally with content */}
        <div className="lunar-topbar hidden border-b border-[var(--border-subtle)] lg:block">
          <nav
            aria-label="Primary guide sections"
            className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-0.5 gap-y-1 px-4 py-2"
          >
            {NAV_TABS.map((tab) => {
              const active = guide.companion.activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleNavigate(tab.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`shrink-0 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'tab-pill-active'
                      : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-elevated)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
            <a
              href="https://appl3tree.github.io/FF-Guides/"
              rel="noopener noreferrer"
              className="ml-auto shrink-0 rounded-xl border border-[var(--border-subtle)] px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[var(--ink-muted)] hover:border-[var(--accent-baron)] hover:text-[var(--accent-baron)]"
            >
              ← FF Hub
            </a>
          </nav>
        </div>

        {/* Main Content Viewport */}
        <main id="main-content" className="mx-auto w-full max-w-7xl flex-1 px-4 py-6">
          {guide.companion.activeTab === 'hub' && (
            <HubView
              progress={progress}
              gates={gates}
              editionMode={guide.state.preferences.editionMode}
              guideMode={guide.state.preferences.guideMode}
              spoilerSafe={guide.state.preferences.spoilerSafe}
              lastVisitedStopId={guide.state.lastVisitedStopId}
              onSetEdition={guide.setEditionMode}
              onSetGuideMode={guide.setGuideMode}
              onNavigate={handleNavigate}
              onJumpToTale={handleJumpToTale}
            />
          )}

          {guide.companion.activeTab === 'walkthrough' && (
            <WalkthroughView
              checked={guide.state.checked}
              onToggle={guide.toggleItem}
              editionMode={guide.state.preferences.editionMode}
              guideMode={guide.state.preferences.guideMode}
              spoilerSafe={guide.state.preferences.spoilerSafe}
              activeTaleFilter={guide.companion.activeTaleFilter}
              showOnlyMissables={guide.companion.showOnlyMissables}
              onSetTaleFilter={guide.setActiveTaleFilter}
              onSetShowOnlyMissables={guide.setShowOnlyMissables}
              onVisitStop={guide.setLastVisitedStop}
              focusedId={focusedId}
            />
          )}

          {guide.companion.activeTab === 'missables' && (
            <MissablesView
              checked={guide.state.checked}
              onToggle={guide.toggleItem}
              editionMode={guide.state.preferences.editionMode}
              spoilerSafe={guide.state.preferences.spoilerSafe}
              focusedId={focusedId}
            />
          )}

          {guide.companion.activeTab === 'notes' && (
            <NotesView
              state={guide.state}
              allowedIds={guide.allowedIds}
              syncStatus={guide.syncStatus}
              onSetNotes={guide.setNotes}
              onImportState={guide.replaceState}
              onResetProgress={guide.resetProgress}
              onOpenAuth={() => setAuthOpen(true)}
            />
          )}

          <Suspense
            fallback={
              <div className="lunar-card rounded-2xl p-8 text-center font-mono text-xs text-[var(--ink-muted)]">
                Loading reference section…
              </div>
            }
          >
            {guide.companion.activeTab === 'moon-tails' && (
              <MoonTailsView
                checked={guide.state.checked}
                onToggle={guide.toggleItem}
                editionMode={guide.state.preferences.editionMode}
                spoilerSafe={guide.state.preferences.spoilerSafe}
                activeMoonPreview={guide.companion.activeMoonPreview}
                onSelectMoonPreview={guide.setActiveMoonPreview}
                focusedId={focusedId}
              />
            )}

            {guide.companion.activeTab === 'bands' && (
              <BandsView
                editionMode={guide.state.preferences.editionMode}
                spoilerSafe={guide.state.preferences.spoilerSafe}
                focusedId={focusedId}
              />
            )}

            {guide.companion.activeTab === 'endgame' && (
              <EndgameView
                checked={guide.state.checked}
                onToggle={guide.toggleItem}
                editionMode={guide.state.preferences.editionMode}
                spoilerSafe={guide.state.preferences.spoilerSafe}
                focusedId={focusedId}
              />
            )}

            {guide.companion.activeTab === 'codex' && (
              <CodexView
                editionMode={guide.state.preferences.editionMode}
                spoilerSafe={guide.state.preferences.spoilerSafe}
                focusedId={focusedId}
                focusSeq={focusSeq}
                onClearFocus={handleClearFocus}
              />
            )}

            {guide.companion.activeTab === 'achievements' && (
              <AchievementsView
                checked={guide.state.checked}
                onToggle={guide.toggleItem}
                editionMode={guide.state.preferences.editionMode}
                spoilerSafe={guide.state.preferences.spoilerSafe}
                focusedId={focusedId}
              />
            )}
          </Suspense>
        </main>

        <footer className="border-t border-[var(--border-subtle)] py-5 text-center text-xs text-[var(--ink-muted)]">
          <p>
            Final Fantasy IV: The After Years — True Moon 100% Companion · 3D Remake &amp; 2D
            Complete Collection
          </p>
        </footer>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="modal-backdrop fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false);
          }}
        >
          <div className="lunar-card flex h-full w-72 flex-col justify-between p-4 shadow-2xl">
            <div className="space-y-4 overflow-y-auto">
              <div className="flex items-center justify-between">
                <span className="font-display text-base font-bold text-[var(--ink-primary)]">
                  Guide Menu
                </span>
                <button
                  ref={mobileCloseBtnRef}
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-ghost rounded-lg px-2 py-1 text-sm"
                  aria-label="Close navigation menu"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-1">
                {NAV_TABS.map((tab) => {
                  const active = guide.companion.activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-current={active ? 'page' : undefined}
                      onClick={() => handleNavigate(tab.id)}
                      className={`block w-full rounded-xl px-3 py-2.5 text-left text-xs font-semibold ${
                        active
                          ? 'tab-pill-active'
                          : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-elevated)]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2 border-t border-[var(--border-subtle)] pt-3">
                <button
                  type="button"
                  aria-pressed={guide.state.preferences.spoilerSafe}
                  onClick={() => guide.setSpoilerSafe(!guide.state.preferences.spoilerSafe)}
                  className="btn-secondary w-full rounded-xl px-3 py-2 text-xs font-semibold"
                >
                  {guide.state.preferences.spoilerSafe ? 'Spoiler-Safe: ON' : 'Spoilers: Visible'}
                </button>
                <a
                  href="https://appl3tree.github.io/FF-Guides/"
                  rel="noopener noreferrer"
                  className="btn-secondary block w-full rounded-xl px-3 py-2 text-center text-xs font-semibold"
                >
                  ← Return to FF-Guides Hub
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      <CommandPalette
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        spoilerSafe={guide.state.preferences.spoilerSafe}
        onNavigate={handleNavigate}
      />

      <AuthSyncModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        user={guide.user}
        syncStatus={guide.syncStatus}
        syncError={guide.syncError}
      />

      <SyncConflictModal
        conflict={guide.conflict}
        spoilerSafe={guide.state.preferences.spoilerSafe}
        onResolve={(c) => void guide.resolveConflict(c)}
      />
    </div>
  );
}

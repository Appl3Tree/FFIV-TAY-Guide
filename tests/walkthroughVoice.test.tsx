import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { WalkthroughView } from '../src/components/views/WalkthroughView';
import type { EditionMode } from '../src/types/guide';

function renderWalkthrough(
  editionMode: EditionMode,
  spoilerSafe = true,
  guideMode: 'completionist' | 'story' = 'completionist',
): string {
  return renderToStaticMarkup(
    <WalkthroughView
      checked={{}}
      onToggle={() => {}}
      editionMode={editionMode}
      guideMode={guideMode}
      spoilerSafe={spoilerSafe}
      activeTaleFilter="all"
      showOnlyMissables={false}
      onSetTaleFilter={() => {}}
      onSetShowOnlyMissables={() => {}}
      onVisitStop={() => {}}
    />,
  );
}

function stopMarkup(html: string, stopId: string): string {
  const start = html.indexOf(`id="${stopId}"`);
  expect(start).toBeGreaterThanOrEqual(0);
  const end = html.indexOf('</article>', start);
  expect(end).toBeGreaterThan(start);
  return html.slice(start, end);
}

describe('WalkthroughView earned jargon & edition filtering', () => {
  it('introduces Moon Phases and Bands in Stop 1 without leaking late-game systems into early 3D Tales', () => {
    const html3d = renderWalkthrough('remake-3d', true);
    const stop1 = stopMarkup(html3d, 'wt-01');
    expect(stop1).toContain('Moon Phases');
    expect(stop1).toContain('Bands');
    expect(stop1).not.toMatch(/Adamantite|Challenge Dungeon|True Moon|Small Tail|Tail Collector|Tradingway|Lost Babil|True Ending/i);

    const beforeCrystals = html3d.slice(0, html3d.indexOf('id="wt-19"'));
    expect(beforeCrystals).not.toMatch(/Challenge Dungeon|Challengingway|True Moon|Depths|Lost Babil|True Ending|Small Tail|Tail Collector|Tradingway/i);

    const stop20 = stopMarkup(html3d, 'wt-20');
    expect(stop20).toContain('True Ending');
    expect(stop20).not.toContain('Golbez');
    expect(stop20).toContain('Man in Black');

    const stop22 = stopMarkup(html3d, 'wt-22');
    expect(stop22).toContain('Lunar Bahamut');
    expect(stop22).not.toContain('Lost Babil');
    expect(stop22).not.toContain('Omega');
  });

  it('shows 2D Challenge Dungeons and PSP Lost Babil only on matching 2D editions', () => {
    const htmlPsp = renderWalkthrough('psp-2d', true);
    const htmlWii = renderWalkthrough('wiiware-2d', true);

    expect(stopMarkup(htmlPsp, 'wt-02')).toContain('Ceodore’s Challenge Dungeon');
    expect(stopMarkup(htmlWii, 'wt-02')).not.toContain('Ceodore’s Challenge Dungeon');
    expect(stopMarkup(htmlPsp, 'wt-02')).not.toContain('Adamantite #1 (3D)');

    expect(stopMarkup(htmlPsp, 'wt-22')).toContain('Lost Babil');
    expect(stopMarkup(htmlWii, 'wt-22')).not.toContain('Lost Babil');
    expect(stopMarkup(htmlPsp, 'wt-22')).not.toContain('Lunar Bahamut');

    const htmlPspStory = renderWalkthrough('psp-2d', true, 'story');
    expect(stopMarkup(htmlPspStory, 'wt-02')).not.toContain('Ceodore’s Challenge Dungeon');
  });
});

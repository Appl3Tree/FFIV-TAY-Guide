import { resolveSpoilerString } from '../lib/spoilerText';
import type { NavTabId } from '../types/guide';
import { TALE_META } from './guideMeta';
import { MISSABLE_CUTOFFS } from './missablesData';
import { TRACKABLE_ITEMS } from './trackables';
import { WALKTHROUGH_STOPS } from './walkthroughData';

export interface SearchDoc {
  id: string;
  title: string;
  subtitle: string;
  tab: NavTabId;
  targetId?: string;
  keywords: string;
  badge: string;
  spoilerSafeTitle?: string;
  spoilerSafeSubtitle?: string;
  searchHaystack?: string;
  _titleLower?: string;
  _subtitleLower?: string;
  _keywordsLower?: string;
  _safeTitleLower?: string;
  _safeSubtitleLower?: string;
  _safeKeywordsLower?: string;
}

const SPOILER_RE = /\[\[SPOILER:([^|\]]+)\|([^\]]+)\]\]/g;

function redactKnownSpoilers(input: string): string {
  return input
    .replace(/\bZeromus['’]s Malice\b/gi, "Lunarians' Tale Climax Boss")
    .replace(/\bZeromus\b/gi, 'Climax Boss')
    .replace(/\bDark Knight Cecil\b/gi, 'Dark Knight')
    .replace(/\bDark Kain\b/gi, 'Kain?')
    .replace(/\bThe Creator\b/gi, 'Final Boss')
    .replace(/\bCreator[123]?\b/g, 'Final Boss')
    .replace(/\bMaenad[12]?\b/gi, 'Mysterious Girl')
    .replace(/\bGolbez\b/gi, 'Man in Black');
}

interface CreateSearchDocInput {
  id: string;
  rawTitle: string;
  rawSpoilerSafeTitle?: string;
  rawSubtitle: string;
  rawSpoilerSafeSubtitle?: string;
  tab: NavTabId;
  targetId?: string;
  rawKeywords: string;
  badge: string;
}

function createSearchDoc(input: CreateSearchDocInput): SearchDoc {
  const title = resolveSpoilerString(input.rawTitle, false);
  const spoilerSafeTitle = redactKnownSpoilers(
    resolveSpoilerString(input.rawSpoilerSafeTitle ?? input.rawTitle, true),
  );
  const subtitle = resolveSpoilerString(input.rawSubtitle, false);
  const spoilerSafeSubtitle = redactKnownSpoilers(
    resolveSpoilerString(input.rawSpoilerSafeSubtitle ?? input.rawSubtitle, true),
  );
  const keywords = input.rawKeywords.replace(SPOILER_RE, '$1 $2').toLowerCase();
  const safeKeywords = redactKnownSpoilers(
    resolveSpoilerString(input.rawKeywords, true),
  ).toLowerCase();
  const _titleLower = title.toLowerCase();
  const _subtitleLower = subtitle.toLowerCase();
  const _keywordsLower = keywords;
  const _safeTitleLower = spoilerSafeTitle.toLowerCase();
  const _safeSubtitleLower = spoilerSafeSubtitle.toLowerCase();
  const _safeKeywordsLower = safeKeywords;

  return {
    id: input.id,
    title,
    spoilerSafeTitle,
    subtitle,
    spoilerSafeSubtitle,
    tab: input.tab,
    targetId: input.targetId,
    keywords,
    badge: input.badge,
    searchHaystack: `${_titleLower} ${_subtitleLower} ${_keywordsLower}`,
    _titleLower,
    _subtitleLower,
    _keywordsLower,
    _safeTitleLower,
    _safeSubtitleLower,
    _safeKeywordsLower,
  };
}

function buildCoreSearchDocs(): SearchDoc[] {
  const docs: SearchDoc[] = [];

  // 1. Tales (10)
  for (const tale of TALE_META) {
    docs.push(
      createSearchDoc({
        id: `search-tale-${tale.id}`,
        rawTitle: tale.label,
        rawSpoilerSafeTitle: tale.label,
        rawSubtitle: `${tale.spoilerLead ?? tale.lead} • ${tale.bestiary3dCount} 3D Bestiary entries`,
        rawSpoilerSafeSubtitle: `${tale.lead} • ${tale.bestiary3dCount} 3D Bestiary entries`,
        tab: 'walkthrough',
        targetId: tale.id,
        rawKeywords: [
          tale.label,
          tale.shortLabel,
          tale.spoilerLead ? `[[SPOILER:${tale.lead}|${tale.spoilerLead}]]` : tale.lead,
          tale.wiiwareNote ?? '',
        ].join(' '),
        badge: 'Tale',
      }),
    );
  }

  // 2. Walkthrough Stops (22)
  for (const stop of WALKTHROUGH_STOPS) {
    const pickupText = stop.pickups.map((p) => `${p.name} ${p.location}`).join(' ');
    const enemyText = stop.inlineEnemies.join(' ');
    const bossText = stop.boss
      ? `${stop.boss.spoilerAlias ? `[[SPOILER:${stop.boss.spoilerAlias}|${stop.boss.name}]]` : stop.boss.name} ${stop.boss.rewards}`
      : '';
    docs.push(
      createSearchDoc({
        id: `search-wt-${stop.id}`,
        rawTitle: stop.title,
        rawSpoilerSafeTitle: stop.spoilerTitle ?? stop.title,
        rawSubtitle: `${stop.taleLabel} • ${stop.area}`,
        tab: 'walkthrough',
        targetId: stop.id,
        rawKeywords: [
          stop.spoilerTitle ? `[[SPOILER:${stop.spoilerTitle}|${stop.title}]]` : stop.title,
          stop.taleLabel,
          stop.area,
          stop.summary,
          stop.moonTip ?? '',
          stop.cutoffWarning ?? '',
          ...(stop.systemIntros ?? []).map((intro) => intro.title),
          stop.bonusRoute?.title ?? '',
          pickupText,
          enemyText,
          bossText,
        ].join(' '),
        badge: `Stop #${stop.order}`,
      }),
    );
  }

  // 3. Missable Cutoffs (14)
  for (const cutoff of MISSABLE_CUTOFFS) {
    docs.push(
      createSearchDoc({
        id: `search-miss-${cutoff.id}`,
        rawTitle: cutoff.title,
        rawSpoilerSafeTitle: cutoff.spoilerAlias ?? cutoff.title,
        rawSubtitle: `${cutoff.taleLabel} • ${cutoff.severity.toUpperCase()} cutoff`,
        tab: 'missables',
        targetId: cutoff.id,
        rawKeywords: [
          cutoff.title,
          cutoff.taleLabel,
          cutoff.cutoffPoint,
          cutoff.consequence,
          ...cutoff.howToSecure,
        ].join(' '),
        badge: 'Missable',
      }),
    );
  }

  // 4. Core Collectible / Trackable shortcuts (zero lazy imports!)
  for (const item of TRACKABLE_ITEMS) {
    if (item.category === 'walkthrough' || item.category === 'missable') continue;
    let tab: NavTabId = 'moon-tails';
    let badge = 'Collectible';
    if (item.category === 'tail') {
      tab = 'moon-tails';
      badge = 'Tail';
    } else if (item.category === 'small-tail') {
      tab = 'moon-tails';
      badge = 'Small Tail';
    } else if (item.category === 'lali-ho') {
      tab = 'moon-tails';
      badge = 'Lali-Ho';
    } else if (item.category === 'adamantite') {
      tab = 'moon-tails';
      badge = 'Adamantite';
    } else if (item.category === 'eidolon') {
      tab = 'walkthrough';
      badge = 'Eidolon';
    } else if (item.category === 'superboss') {
      tab = 'endgame';
      badge = 'Superboss';
    } else if (item.category === 'achievement') {
      tab = 'achievements';
      badge = 'Achievement';
    }

    const rawTitle =
      item.id === 'sb-creator' ? 'Final Boss: The Creator (Bottommost Depths)' : item.label;
    const rawSpoilerSafeTitle =
      item.id === 'sb-creator' ? 'Final Boss (Bottommost Depths)' : item.label;
    const extraKeywords =
      item.id === 'sb-creator'
        ? ' [[SPOILER:final boss|the creator]] final boss bottommost depths'
        : '';

    docs.push(
      createSearchDoc({
        id: `search-trk-${item.id}`,
        rawTitle,
        rawSpoilerSafeTitle,
        rawSubtitle: item.missable ? 'Can be missed' : badge,
        tab,
        targetId: item.id,
        rawKeywords: `${item.label}${extraKeywords} ${item.category} ${item.taleId ?? ''}`,
        badge,
      }),
    );
  }

  return docs;
}

export const CORE_SEARCH_DOCS: SearchDoc[] = buildCoreSearchDocs();

let extendedDocsPromise: Promise<SearchDoc[]> | null = null;

/**
 * Dynamically imports the 4 lazy data chunks ONLY when the Command Palette
 * is opened or queried — keeping all 4 chunks at 0 B on cold load!
 */
export function loadExtendedSearchDocs(): Promise<SearchDoc[]> {
  if (extendedDocsPromise) return extendedDocsPromise;

  extendedDocsPromise = Promise.all([
    import('./moonTailsData'),
    import('./bandsEndgameData'),
    import('./achievementsData'),
    import('./encyclopediaData'),
    import('./bestiaryCatalog'),
  ]).then(([moonTails, bandsEndgame, achievements, encyclopedia, bestiaryCatalog]) => {
    const docs: SearchDoc[] = [];

    for (const phase of moonTails.MOON_PHASES) {
      docs.push(
        createSearchDoc({
          id: `search-moon-${phase.id}`,
          rawTitle: phase.name,
          rawSubtitle: `Attack ${phase.attackMod} • Special abilities ${phase.skillMod} • White Magic ${phase.whiteMagicMod} • Black Magic ${phase.blackMagicMod}`,
          tab: 'moon-tails',
          targetId: phase.id,
          rawKeywords: [phase.name, phase.divineHealEffect, phase.tacticalSummary, ...phase.storyTriggers].join(' '),
          badge: 'Moon Phase',
        }),
      );
    }

    for (const spawn of moonTails.MOON_RARE_SPAWNS) {
      docs.push(
        createSearchDoc({
          id: `search-spawn-${spawn.id}`,
          rawTitle: `${spawn.enemyName} (${spawn.moonPhase} Moon)`,
          rawSubtitle: `${spawn.dropName} • ${spawn.taleLocation}`,
          tab: 'moon-tails',
          targetId: spawn.id,
          rawKeywords: [
            spawn.enemyName,
            spawn.moonPhase,
            spawn.taleLocation,
            spawn.crystalsLocation,
            spawn.dropName,
            spawn.note ?? '',
          ].join(' '),
          badge: 'Rare Spawn',
        }),
      );
    }

    for (const hero of bandsEndgame.PLAYABLE_CHARACTERS) {
      docs.push(
        createSearchDoc({
          id: `search-char-${hero.id}`,
          rawTitle: hero.name,
          rawSpoilerSafeTitle: hero.spoilerAlias ?? hero.name,
          rawSubtitle: `${hero.originLabel} • ${hero.role}`,
          tab: 'bands',
          targetId: hero.id,
        rawKeywords: [
          hero.spoilerAlias ? `[[SPOILER:${hero.spoilerAlias}|${hero.name}]]` : hero.name,
          hero.originLabel,
          hero.role,
          ...hero.commands,
          hero.unlockNote,
        ].join(' '),
          badge: 'Character',
        }),
      );
    }

    for (const band of bandsEndgame.BAND_ABILITIES) {
      docs.push(
        createSearchDoc({
          id: `search-band-${band.id}`,
          rawTitle: band.name,
          rawSubtitle: `${band.members.join(' + ')} • ${band.mpCost} MP${band.breaksDamageLimit ? ' • Breaks 9,999 cap' : ''}`,
          tab: 'bands',
          targetId: band.id,
          rawKeywords: [band.name, ...band.members, band.commands2d, band.effect, band.recommendedFor, band.tier].join(
            ' ',
          ),
          badge: `Band (${band.tier})`,
        }),
      );
    }

    for (const boss of bandsEndgame.SUPERBOSSES) {
      docs.push(
        createSearchDoc({
          id: `search-sb-${boss.id}`,
          rawTitle: boss.id === 'sb-creator' ? 'Final Boss: The Creator (Bottommost Depths)' : boss.name,
          rawSpoilerSafeTitle:
            boss.id === 'sb-creator' ? 'Final Boss (Bottommost Depths)' : (boss.spoilerAlias ?? boss.name),
          rawSubtitle: boss.hpVerified ? `${boss.location} • ${boss.hpVerified}` : boss.location,
          tab: 'endgame',
          targetId: boss.id,
          rawKeywords: [
            boss.spoilerAlias ? `[[SPOILER:${boss.spoilerAlias}|${boss.name}]]` : boss.name,
            boss.location,
            boss.hpVerified ?? '',
            boss.unlockOrRequirement,
            boss.reward,
            boss.recommendedParty,
            boss.moonPhaseTip,
            ...boss.keyMechanics,
          ].join(' '),
          badge: 'Superboss',
        }),
      );
    }

    for (const cd of bandsEndgame.CHALLENGE_DUNGEONS_2D) {
      docs.push(
        createSearchDoc({
          id: `search-cd-${cd.id}`,
          rawTitle: `${cd.taleLabel} Challenge Dungeon (2D)`,
          rawSubtitle: cd.location2d,
          tab: 'endgame',
          targetId: cd.id,
          rawKeywords: [cd.taleLabel, cd.location2d, ...cd.keyRewards, cd.remake3dReplacement, cd.wiiwareNote ?? ''].join(
            ' ',
          ),
          badge: '2D Challenge',
        }),
      );
    }

    for (const enemy of encyclopedia.BESTIARY_ENTRIES) {
      docs.push(
        createSearchDoc({
          id: `search-be-${enemy.id}`,
          rawTitle: enemy.name,
          rawSpoilerSafeTitle: enemy.spoilerAlias ?? enemy.name,
          rawSubtitle: `${enemy.category} • ${enemy.location}`,
          tab: 'codex',
          targetId: enemy.id,
          rawKeywords: [
            enemy.spoilerAlias ? `[[SPOILER:${enemy.spoilerAlias}|${enemy.name}]]` : enemy.name,
            enemy.location,
            enemy.weaknesses,
            enemy.dropsOrSteal,
            enemy.tactics,
            enemy.moonPhase ?? '',
            ...enemy.taleLabels,
          ].join(' '),
          badge: 'Bestiary',
        }),
      );
    }

    for (const e3d of bestiaryCatalog.BESTIARY_3D_621) {
      const slotNum = `#${String(e3d.number).padStart(3, '0')}`;
      docs.push(
        createSearchDoc({
          id: `search-b3d-${e3d.id}`,
          rawTitle: `${slotNum} ${e3d.name} (${e3d.taleLabel})`,
          rawSpoilerSafeTitle: e3d.spoilerAlias
            ? `${slotNum} ${e3d.spoilerAlias} (${e3d.taleLabel})`
            : `${slotNum} ${e3d.name} (${e3d.taleLabel})`,
          rawSubtitle: `3D Bestiary • ${e3d.location}${e3d.moonPhase ? ` • ${e3d.moonPhase} Moon` : ''}`,
          tab: 'codex',
          targetId: e3d.id,
          rawKeywords: [
            slotNum,
            `#${e3d.number}`,
            e3d.spoilerAlias ? `[[SPOILER:${e3d.spoilerAlias}|${e3d.name}]]` : e3d.name,
            e3d.taleLabel,
            e3d.location,
            e3d.weaknesses,
            e3d.dropsOrSteal,
            e3d.moonPhase ? `${e3d.moonPhase} moon` : '',
            e3d.missable ? 'missable' : '',
            e3d.missableNote ?? '',
            e3d.note ?? '',
            '3d bestiary',
          ].join(' '),
          badge: '3D Bestiary',
        }),
      );
    }

    for (const e2d of bestiaryCatalog.BESTIARY_2D_363) {
      const numCode = `#${String(e2d.number).padStart(3, '0')}`;
      docs.push(
        createSearchDoc({
          id: `search-b2d-${e2d.id}`,
          rawTitle: `${numCode} ${e2d.name}`,
          rawSpoilerSafeTitle: e2d.spoilerAlias ? `${numCode} ${e2d.spoilerAlias}` : `${numCode} ${e2d.name}`,
          rawSubtitle: `2D PSP/Wii • HP ${e2d.hp} • ${e2d.location}`,
          tab: 'codex',
          targetId: e2d.id,
          rawKeywords: [
            numCode,
            `#${e2d.number}`,
            e2d.spoilerAlias ? `[[SPOILER:${e2d.spoilerAlias}|${e2d.name}]]` : e2d.name,
            ...e2d.taleLabels,
            e2d.location,
            e2d.weaknesses,
            e2d.dropsOrSteal,
            e2d.moonPhase ? `${e2d.moonPhase} moon` : '',
            e2d.editionTag === 'psp-only' ? 'psp lost babil' : '',
            e2d.removedIn3d ? '2d only challenge dungeon retro' : '',
            e2d.note ?? '',
            '2d bestiary psp wiiware',
          ].join(' '),
          badge: e2d.editionTag === 'psp-only' ? '2D PSP' : '2D Bestiary',
        }),
      );
    }

    for (const item of encyclopedia.ARMORY_ITEMS) {
      docs.push(
        createSearchDoc({
          id: `search-arm-${item.id}`,
          rawTitle: item.name,
          rawSubtitle: `${item.slot} • ${item.users}`,
          tab: 'codex',
          targetId: item.id,
          rawKeywords: [
            item.name,
            item.slot,
            item.users,
            item.statsSummary,
            item.source3d,
            item.source2d,
            item.missableNote ?? '',
          ].join(' '),
          badge: 'Armory',
        }),
      );
    }

    for (const shop of encyclopedia.REGIONAL_SHOPS) {
      docs.push(
        createSearchDoc({
          id: `search-shop-${shop.shopName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
          rawTitle: shop.shopName,
          rawSubtitle: shop.location,
          tab: 'codex',
          targetId: shop.shopName,
          rawKeywords: [
            shop.shopName,
            shop.location,
            shop.editionNote ?? '',
            ...shop.items.map((i) => `${i.name} ${i.price} ${i.note ?? ''}`),
          ].join(' '),
          badge: 'Shop',
        }),
      );
    }

    for (const ach of achievements.STEAM_ACHIEVEMENTS) {
      docs.push(
        createSearchDoc({
          id: `search-ach-ext-${ach.id}`,
          rawTitle: `#${ach.number} ${ach.name}`,
          rawSubtitle: `${ach.category === 'Meta' ? 'Overall' : ach.category} • ${ach.requirement}`,
          tab: 'achievements',
          targetId: ach.id,
          rawKeywords: [ach.name, ach.requirement, ach.category, ach.tip].join(' '),
          badge: 'Achievement',
        }),
      );
    }

    return docs;
  });

  return extendedDocsPromise;
}

/**
 * Merges core and extended search docs, deduplicating by `${tab}:${targetId}`
 * and preferring richer extended docs when both exist.
 */
export function mergeSearchDocs(core: SearchDoc[], extended: SearchDoc[]): SearchDoc[] {
  if (extended.length === 0) return core;

  const extendedByKey = new Map<string, SearchDoc>();
  for (const doc of extended) {
    extendedByKey.set(`${doc.tab}:${doc.targetId ?? doc.id}`, doc);
  }

  const merged: SearchDoc[] = [];
  const seenKeys = new Set<string>();

  for (const doc of core) {
    const key = `${doc.tab}:${doc.targetId ?? doc.id}`;
    if (seenKeys.has(key)) continue;
    seenKeys.add(key);
    merged.push(extendedByKey.get(key) ?? doc);
  }

  for (const doc of extended) {
    const key = `${doc.tab}:${doc.targetId ?? doc.id}`;
    if (seenKeys.has(key)) continue;
    seenKeys.add(key);
    merged.push(doc);
  }

  return merged;
}

export function searchDocs(
  docs: SearchDoc[],
  query: string,
  limit = 24,
  spoilerSafe = false,
): SearchDoc[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return docs.slice(0, limit);

  const tokens = trimmed.split(/\s+/).filter(Boolean);
  const scored: { doc: SearchDoc; score: number }[] = [];

  for (const doc of docs) {
    const titleLower = spoilerSafe
      ? (doc._safeTitleLower ?? (doc.spoilerSafeTitle ?? doc.title).toLowerCase())
      : (doc._titleLower ?? doc.title.toLowerCase());
    const subtitleLower = spoilerSafe
      ? (doc._safeSubtitleLower ?? (doc.spoilerSafeSubtitle ?? doc.subtitle).toLowerCase())
      : (doc._subtitleLower ?? doc.subtitle.toLowerCase());
    const keywordsLower = spoilerSafe
      ? (doc._safeKeywordsLower ?? doc.keywords)
      : (doc._keywordsLower ?? doc.keywords);
    let score = 0;
    let matchedAll = true;

    for (const token of tokens) {
      if (titleLower === token) {
        score += 120;
      } else if (titleLower.startsWith(token)) {
        score += 80;
      } else if (titleLower.includes(token)) {
        score += 50;
      } else if (subtitleLower.includes(token)) {
        score += 25;
      } else if (keywordsLower.includes(token)) {
        score += 12;
      } else {
        matchedAll = false;
        break;
      }
    }

    if (matchedAll) {
      if (titleLower.includes(trimmed)) score += 60;
      scored.push({ doc, score });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.doc.title.localeCompare(b.doc.title));
  return scored.slice(0, limit).map((entry) => entry.doc);
}

import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ARTWORKS, MOVEMENTS, THEMES, type Artwork } from './data';
import { HISTORY_EVENTS, type HistoryEvent } from './events';
import { buildTimeline, isPublicDomain, shouldShowImage, sortByYear } from './timeline';

function artwork(overrides: Partial<Artwork>): Artwork {
  return {
    id: 1,
    titleZh: '作品',
    titleEn: 'Work',
    artistZh: '畫家',
    artistEn: 'Painter',
    dateLabel: '1900',
    sortYear: 1900,
    approximate: false,
    artistDied: 1900,
    toledoObjectId: 1,
    theme: 'modern-life',
    movement: 'realism',
    description: '說明',
    image: { width: 800, height: 600 },
    ...overrides,
  };
}

describe('sortByYear', () => {
  it('應該依年代由早到晚排序，同年代依 id 排序', () => {
    const items = [
      artwork({ id: 3, sortYear: 1920 }),
      artwork({ id: 2, sortYear: 1880 }),
      artwork({ id: 1, sortYear: 1920 }),
    ];
    expect(sortByYear(items).map((a) => a.id)).toEqual([2, 1, 3]);
  });

  it('應該不改動傳入的陣列', () => {
    const items = [artwork({ id: 2, sortYear: 1950 }), artwork({ id: 1, sortYear: 1850 })];
    sortByYear(items);
    expect(items.map((a) => a.id)).toEqual([2, 1]);
  });
});

function historyEvent(overrides: Partial<HistoryEvent>): HistoryEvent {
  return {
    id: 'event',
    yearLabel: '1900',
    sortYear: 1900,
    titleZh: '事件',
    titleEn: 'Event',
    impact: '影響',
    ...overrides,
  };
}

describe('buildTimeline', () => {
  it('應該把事件排進所屬年代，並和作品依年份交錯', () => {
    const groups = buildTimeline(
      [artwork({ id: 1, sortYear: 1912 }), artwork({ id: 2, sortYear: 1919 })],
      [historyEvent({ id: 'ww1', sortYear: 1914 })],
    );
    expect(groups).toHaveLength(1);
    expect(groups[0].entries.map((e) => (e.kind === 'event' ? e.event.id : e.artwork.id))).toEqual([1, 'ww1', 2]);
  });

  it('應該在同一年時把事件排在作品前面', () => {
    const [group] = buildTimeline([artwork({ id: 1, sortYear: 1929 })], [historyEvent({ sortYear: 1929 })]);
    expect(group.entries.map((e) => e.kind)).toEqual(['event', 'artwork']);
  });

  it('應該讓只有事件的年代也成為一組', () => {
    const groups = buildTimeline([artwork({ sortYear: 1912 })], [historyEvent({ sortYear: 1933 })]);
    expect(groups.map((g) => g.decade)).toEqual([1910, 1930]);
  });
});

describe('世界大事資料', () => {
  it('應該 id 不重複', () => {
    const ids = HISTORY_EVENTS.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('應該都落在展覽涵蓋的 1846–1970 年之間', () => {
    for (const e of HISTORY_EVENTS) {
      expect(e.sortYear).toBeGreaterThanOrEqual(1846);
      expect(e.sortYear).toBeLessThanOrEqual(1970);
    }
  });

  it('應該每件附帶作品的圖檔都存在', () => {
    for (const e of HISTORY_EVENTS) {
      for (const work of e.works?.items ?? []) {
        const file = join(process.cwd(), 'public/images/exhibitions/modern-art/events', work.file);
        expect(existsSync(file), work.file).toBe(true);
      }
    }
  });

  it('應該附帶作品的作者在 2026 年已屬公有領域', () => {
    for (const e of HISTORY_EVENTS) {
      if (e.works) expect(isPublicDomain(e.works.artistDied, new Date('2026-12-17'))).toBe(true);
    }
  });

  it('應該依年份由早到晚排列，方便維護', () => {
    const years = HISTORY_EVENTS.map((e) => e.sortYear);
    expect(years).toEqual([...years].sort((a, b) => a - b));
  });
});

describe('isPublicDomain', () => {
  it('應該在逝世後第 70 年年底前視為受保護', () => {
    expect(isPublicDomain(1956, new Date(2026, 11, 31))).toBe(false);
  });

  it('應該在逝世後第 71 年 1 月 1 日起視為公有領域', () => {
    expect(isPublicDomain(1956, new Date(2027, 0, 1))).toBe(true);
  });

  it('應該把 1955 年逝世者在 2026 年視為公有領域', () => {
    expect(isPublicDomain(1955, new Date(2026, 0, 1))).toBe(true);
  });
});

describe('shouldShowImage', () => {
  const today = new Date(2026, 11, 17);

  it('應該在受保護作品即使有圖檔時也不顯示圖片', () => {
    expect(shouldShowImage(artwork({ artistDied: 1973 }), today)).toBe(false);
  });

  it('應該在公有領域但沒有圖檔時不顯示圖片', () => {
    expect(shouldShowImage(artwork({ artistDied: 1890, image: null }), today)).toBe(false);
  });

  it('應該在公有領域且有圖檔時顯示圖片', () => {
    expect(shouldShowImage(artwork({ artistDied: 1890 }), today)).toBe(true);
  });
});

describe('展覽資料完整性', () => {
  it('應該每件作品的 id 都不重複', () => {
    const ids = ARTWORKS.map((a) => a.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('應該每件作品都對應到存在的策展主題與藝術運動', () => {
    const themeIds = new Set(THEMES.map((t) => t.id));
    const movementIds = new Set(MOVEMENTS.map((m) => m.id));
    for (const a of ARTWORKS) {
      expect(themeIds.has(a.theme), `${a.titleZh} 的主題`).toBe(true);
      expect(movementIds.has(a.movement), `${a.titleZh} 的藝術運動`).toBe(true);
    }
  });

  it('應該有圖檔的作品都附托雷多原始頁面', () => {
    for (const a of ARTWORKS.filter((x) => x.image !== null)) {
      expect(a.toledoObjectId, a.titleZh).not.toBeNull();
    }
  });

  it('應該 2026 年時不會顯示任何受保護作品的圖片', () => {
    const today = new Date(2026, 11, 17);
    const leaked = ARTWORKS.filter((a) => a.image !== null && !isPublicDomain(a.artistDied, today));
    expect(leaked.map((a) => a.titleZh)).toEqual([]);
  });
});

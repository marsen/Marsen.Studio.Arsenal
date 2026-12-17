import { describe, expect, it } from 'vitest';
import { ARTWORKS, MOVEMENTS, THEMES, type Artwork } from './data';
import { groupByDecade, isPublicDomain, shouldShowImage, sortByYear } from './timeline';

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

describe('groupByDecade', () => {
  it('應該把作品分到所屬年代，並依年代排序', () => {
    const groups = groupByDecade([
      artwork({ id: 1, sortYear: 1911 }),
      artwork({ id: 2, sortYear: 1846 }),
      artwork({ id: 3, sortYear: 1919 }),
    ]);
    expect(groups.map((g) => g.decade)).toEqual([1840, 1910]);
    expect(groups[1].items.map((a) => a.id)).toEqual([1, 3]);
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

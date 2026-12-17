import type { Artwork, MovementId, ThemeId } from './data';
import type { HistoryEvent } from './events';

/** 著作財產權保護期：作者逝世後 70 年，算到該年年底（美、歐標準；台灣為 50 年，取較嚴者）。 */
export const PROTECTION_YEARS = 70;

export type CategoryMode = 'theme' | 'movement';

/** 依完成年代排序；同年代再依內部編號，確保順序穩定。 */
export function sortByYear(items: readonly Artwork[]): Artwork[] {
  return [...items].sort((a, b) => a.sortYear - b.sortYear || a.id - b.id);
}

/** 時間軸上的一格：一件作品，或一件世界大事。 */
export type TimelineEntry =
  | { kind: 'artwork'; sortYear: number; artwork: Artwork }
  | { kind: 'event'; sortYear: number; event: HistoryEvent };

export type DecadeEntries = {
  decade: number;
  entries: TimelineEntry[];
};

/**
 * 把作品和世界大事排進同一條時間軸，依年代分組。
 * 同一年時事件排在作品前面，讓人先看到背景再看作品。
 */
export function buildTimeline(
  artworks: readonly Artwork[],
  events: readonly HistoryEvent[],
): DecadeEntries[] {
  const entries: TimelineEntry[] = [
    ...events.map((event) => ({ kind: 'event' as const, sortYear: event.sortYear, event })),
    ...sortByYear(artworks).map((artwork) => ({ kind: 'artwork' as const, sortYear: artwork.sortYear, artwork })),
  ];
  // sort 是穩定排序：同年時保留「事件在前、作品依 id」的順序
  entries.sort((a, b) => a.sortYear - b.sortYear);

  const groups: DecadeEntries[] = [];
  for (const entry of entries) {
    const decade = Math.floor(entry.sortYear / 10) * 10;
    const last = groups.at(-1);
    if (last && last.decade === decade) last.entries.push(entry);
    else groups.push({ decade, entries: [entry] });
  }
  return groups;
}

/** 逝世年 + 70 年的年底屆滿，隔年 1 月 1 日起屬公有領域。 */
export function isPublicDomain(artistDied: number, today: Date): boolean {
  return today.getFullYear() > artistDied + PROTECTION_YEARS;
}

/** 有圖檔且已屬公有領域才顯示圖片；就算誤放了受保護作品的圖檔，畫面也不會出現。 */
export function shouldShowImage(artwork: Artwork, today: Date): boolean {
  return artwork.image !== null && isPublicDomain(artwork.artistDied, today);
}

/** 取得作品在指定分類方式下所屬的分類 id。 */
export function categoryOf(artwork: Artwork, mode: CategoryMode): ThemeId | MovementId {
  return mode === 'theme' ? artwork.theme : artwork.movement;
}

export function toledoUrl(objectId: number): string {
  return `https://emuseum.toledomuseum.org/objects/${objectId}`;
}

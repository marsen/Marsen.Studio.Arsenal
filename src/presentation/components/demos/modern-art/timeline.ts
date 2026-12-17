import type { Artwork, MovementId, ThemeId } from './data';

/** 著作財產權保護期：作者逝世後 70 年，算到該年年底（美、歐標準；台灣為 50 年，取較嚴者）。 */
export const PROTECTION_YEARS = 70;

export type CategoryMode = 'theme' | 'movement';

export type DecadeGroup = {
  decade: number;
  items: Artwork[];
};

/** 依完成年代排序；同年代再依內部編號，確保順序穩定。 */
export function sortByYear(items: readonly Artwork[]): Artwork[] {
  return [...items].sort((a, b) => a.sortYear - b.sortYear || a.id - b.id);
}

/** 依年代（1840、1850…）分組，輸入不必先排序。 */
export function groupByDecade(items: readonly Artwork[]): DecadeGroup[] {
  const groups: DecadeGroup[] = [];
  for (const item of sortByYear(items)) {
    const decade = Math.floor(item.sortYear / 10) * 10;
    const last = groups.at(-1);
    if (last && last.decade === decade) last.items.push(item);
    else groups.push({ decade, items: [item] });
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

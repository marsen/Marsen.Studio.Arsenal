import { useTranslations } from 'next-intl';
import type { HistoryEvent } from './events';
import { SERIF } from './ThemeFrame';

/**
 * 時間軸上的世界大事：空心圓點加上下兩條細線，不放圖片，
 * 跟作品的說明牌在視覺上明顯分開。
 */
export default function HistoryEventMarker({ event }: { event: HistoryEvent }) {
  const t = useTranslations('modernArt');

  return (
    <aside
      aria-label={`${t('eventLabel')}：${event.titleZh}`}
      className="relative mb-20 grid grid-cols-1 sm:grid-cols-[88px_minmax(0,1fr)]"
    >
      <span
        aria-hidden
        className="absolute left-[7px] top-[1.9rem] size-[11px] rounded-full border border-[var(--ma-muted)] bg-[var(--ma-bg)] sm:left-[83px]"
      />
      <div
        className="pb-2 pl-8 pt-6 text-[var(--ma-muted)] sm:pb-0 sm:pl-0 sm:pr-7 sm:text-right"
        style={SERIF}
      >
        <span className="text-base tabular-nums">{event.yearLabel}</span>
      </div>
      <div className="ml-8 max-w-2xl border-y border-[var(--ma-line)] py-6">
        <p className="mb-2 text-xs tracking-wide text-[var(--ma-muted)]">{t('eventLabel')}</p>
        <h3 className="text-xl leading-snug" style={SERIF}>
          {event.titleZh}
        </h3>
        <p className="mb-3 text-sm italic text-[var(--ma-muted)]">{event.titleEn}</p>
        <p className="text-sm leading-7 text-[var(--ma-fg)] opacity-90">{event.impact}</p>
      </div>
    </aside>
  );
}

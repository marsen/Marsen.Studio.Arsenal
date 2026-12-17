import Image from 'next/image';
import { useTranslations } from 'next-intl';
import type { HistoryEvent } from './events';
import { SERIF } from './ThemeFrame';

export const EVENT_IMAGE_DIR = '/images/exhibitions/modern-art/events';

type Props = {
  event: HistoryEvent;
  /** 相關作品的作者已過保護期才顯示圖片，規則跟展品一致 */
  showWorkImages: boolean;
};

/**
 * 時間軸上的世界大事：空心圓點加上下兩條細線，跟作品的說明牌在視覺上明顯分開。
 * 少數事件附上相關作品（例如 1933 年的希特勒水彩），以小圖放在說明下方。
 */
export default function HistoryEventMarker({ event, showWorkImages }: Props) {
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
        {event.works && (
          <div className="mt-6">
            <p className="mb-3 text-xs tracking-wide text-[var(--ma-muted)]">{event.works.titleZh}</p>
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {event.works.items.map((work) => (
                <li key={work.id}>
                  {showWorkImages && (
                    <div className="relative mb-2 aspect-[4/3] w-full bg-[var(--ma-wall)]">
                      <Image
                        src={`${EVENT_IMAGE_DIR}/${work.file}`}
                        alt={`${event.works?.artistZh}《${work.titleZh}》`}
                        fill
                        sizes="(min-width: 640px) 320px, 100vw"
                        className="object-contain"
                      />
                    </div>
                  )}
                  <p className="text-sm" style={SERIF}>
                    《{work.titleZh}》
                  </p>
                  <p className="text-xs italic text-[var(--ma-muted)]">{work.titleEn}</p>
                  <p className="text-xs text-[var(--ma-muted)]">
                    {event.works?.artistZh} · {work.year} · {work.medium}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs leading-relaxed text-[var(--ma-muted)]">
              {event.works.credit} ·{' '}
              <a
                href={event.works.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[var(--ma-line)] underline-offset-4 hover:decoration-[var(--ma-fg)]"
              >
                {t('originalPage')}
              </a>
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}

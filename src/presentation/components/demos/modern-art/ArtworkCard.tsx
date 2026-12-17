'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import type { Artwork, Category } from './data';
import { SERIF } from './ThemeFrame';
import { toledoUrl } from './timeline';

type Props = {
  artwork: Artwork;
  category: Category<string>;
  showImage: boolean;
  onZoom: (artwork: Artwork) => void;
};

export const IMAGE_DIR = '/images/exhibitions/modern-art';

/** 一件作品：左邊年份、中間畫作、右邊像美術館牆上的說明牌。 */
export default function ArtworkCard({ artwork, category, showImage, onZoom }: Props) {
  const t = useTranslations('modernArt');
  const source = artwork.toledoObjectId === null ? null : toledoUrl(artwork.toledoObjectId);

  return (
    <article
      id={`artwork-${artwork.id}`}
      data-artwork-id={artwork.id}
      className="relative mb-20 grid grid-cols-1 sm:grid-cols-[88px_minmax(0,1fr)]"
    >
      <span
        aria-hidden
        className="absolute left-[9px] top-[0.55em] size-[7px] rounded-full sm:left-[85px]"
        style={{ background: category.color }}
      />
      <div className="pb-3 pl-8 text-[var(--ma-muted)] sm:pb-0 sm:pl-0 sm:pr-7 sm:text-right" style={SERIF}>
        <span className="text-base tabular-nums">{artwork.dateLabel}</span>
        {artwork.approximate && <span className="block text-xs">{t('approximate')}</span>}
      </div>

      <div className="grid grid-cols-1 items-start gap-8 pl-8 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] sm:pl-8">
        {showImage && artwork.image ? (
          <button
            type="button"
            onClick={() => onZoom(artwork)}
            aria-label={t('zoom', { title: artwork.titleZh })}
            className="block cursor-zoom-in"
          >
            <Image
              src={`${IMAGE_DIR}/${artwork.id}.jpg`}
              alt={artwork.titleZh}
              width={artwork.image.width}
              height={artwork.image.height}
              sizes="(min-width: 768px) 320px, 100vw"
              className="h-auto w-full shadow-[0_18px_40px_-12px_rgba(0,0,0,0.55)]"
            />
          </button>
        ) : source ? (
          <a
            href={source}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex aspect-[4/3.3] flex-col justify-end border border-[var(--ma-line)] bg-[var(--ma-wall)] p-5 text-sm"
          >
            <span className="mb-2 text-xs leading-relaxed text-[var(--ma-muted)]">{t('protectedNote')}</span>
            <span className="text-[var(--ma-fg)] underline decoration-[var(--ma-line)] underline-offset-4 group-hover:decoration-[var(--ma-fg)]">
              {t('viewAtToledo')}
            </span>
          </a>
        ) : (
          <div className="flex aspect-[4/3.3] items-end border border-[var(--ma-line)] bg-[var(--ma-wall)] p-5 text-xs text-[var(--ma-muted)]">
            {t('noImage')}
          </div>
        )}

        <div className="max-w-xl">
          <p className="mb-3 text-xs tracking-wide text-[var(--ma-muted)]">{category.nameZh}</p>
          <h3 className="text-2xl leading-snug" style={SERIF}>
            {artwork.titleZh}
          </h3>
          <p className="mb-4 text-sm italic text-[var(--ma-muted)]">{artwork.titleEn}</p>
          <p className="mb-5 text-sm">
            {artwork.artistZh}
            <span className="text-[var(--ma-muted)]"> · {artwork.artistEn}</span>
          </p>
          <p className="mb-5 text-[15px] leading-[1.9] text-[var(--ma-fg)] opacity-90">{artwork.description}</p>
          <p className="text-xs leading-relaxed text-[var(--ma-muted)]">
            {showImage ? (
              <>
                {t('creditImage')}
                {source && (
                  <>
                    {' · '}
                    <a href={source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[var(--ma-fg)]">
                      {t('originalPage')}
                    </a>
                  </>
                )}
                {' · '}
                {t('publicDomain')}
              </>
            ) : (
              <>
                © {artwork.artistEn} {t('rightsHolders')}
                {source && (
                  <>
                    {' · '}
                    <a href={source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[var(--ma-fg)]">
                      {t('toledoRecord')}
                    </a>
                  </>
                )}
              </>
            )}
            <br />
            {t('artistDied', { year: artwork.artistDied })}
          </p>
        </div>
      </div>
    </article>
  );
}

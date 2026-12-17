'use client';

import Image from 'next/image';
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { useTranslations } from 'next-intl';
import ArtworkCard, { IMAGE_DIR } from './ArtworkCard';
import { CategoryBar, CategoryRail } from './CategoryRail';
import { ARTWORKS, MOVEMENTS, THEMES, type Artwork, type Category } from './data';
import { getServerSnapshot, getSnapshot, saveMode, subscribe } from './modeStorage';
import { HISTORY_EVENTS } from './events';
import HistoryEventMarker from './HistoryEventMarker';
import { SERIF } from './ThemeFrame';
import {
  buildTimeline,
  categoryOf,
  isPublicDomain,
  shouldShowImage,
  sortByYear,
  type CategoryMode,
} from './timeline';

type Props = {
  /** 由伺服器傳入今天的日期（ISO），讓 SSR 與瀏覽器的公有領域判斷一致。 */
  todayIso: string;
};

const DECADES = buildTimeline(ARTWORKS, HISTORY_EVENTS);
const ORDERED = sortByYear(ARTWORKS);

export default function ExhibitionTimeline({ todayIso }: Props) {
  const t = useTranslations('modernArt');
  const today = useMemo(() => new Date(todayIso), [todayIso]);
  const mode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const categories: Category<string>[] = mode === 'theme' ? THEMES : MOVEMENTS;
  const byId = useMemo(() => new Map(categories.map((c) => [c.id, c])), [categories]);

  // 只記「目前看到哪一件作品」，所屬分類依當下的 mode 推導，切換分類時不用重算
  const [activeArtworkId, setActiveArtworkId] = useState(ORDERED[0].id);
  const activeArtwork = ORDERED.find((a) => a.id === activeArtworkId) ?? ORDERED[0];
  const activeCategoryId = categoryOf(activeArtwork, mode);

  const [zoomed, setZoomed] = useState<Artwork | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // 捲動時找出「視窗中線以上的最後一件作品」，長卡片時比 IntersectionObserver 穩定
  useEffect(() => {
    let frame = 0;
    const pick = () => {
      frame = 0;
      const line = window.innerHeight * 0.5;
      let current: number | null = null;
      for (const el of document.querySelectorAll<HTMLElement>('[data-artwork-id]')) {
        if (el.getBoundingClientRect().top <= line) current = Number(el.dataset.artworkId);
        else break;
      }
      if (current !== null) setActiveArtworkId(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(pick);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  /** 跳到該分類在目前位置之後的下一件作品；後面沒有就回到第一件。 */
  const jumpTo = useCallback(
    (categoryId: string) => {
      const line = window.innerHeight * 0.5;
      const candidates = ORDERED.filter((a) => categoryOf(a, mode) === categoryId);
      const next =
        candidates.find((a) => {
          const el = document.getElementById(`artwork-${a.id}`);
          return el !== null && el.getBoundingClientRect().top > line + 10;
        }) ?? candidates[0];
      document.getElementById(`artwork-${next?.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    },
    [mode],
  );

  const openZoom = (artwork: Artwork) => {
    setZoomed(artwork);
    dialogRef.current?.showModal();
  };

  const railProps = {
    categories,
    activeId: activeCategoryId,
    mode,
    onModeChange: (next: CategoryMode) => saveMode(next),
    onJump: jumpTo,
  };

  return (
    <>
      <CategoryBar {...railProps} />

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-[minmax(0,1fr)_220px]">
        <div className="relative py-12">
          <span aria-hidden className="absolute bottom-0 left-3 top-0 w-px bg-[var(--ma-line)] sm:left-[88px]" />
          {DECADES.map((group) => (
            <section key={group.decade} aria-label={t('decade', { decade: group.decade })}>
              <h2
                className="relative mb-10 mt-6 bg-[var(--ma-bg)] py-2 pl-8 text-3xl font-normal text-[var(--ma-muted)] sm:pl-[120px]"
                style={SERIF}
              >
                {t('decade', { decade: group.decade })}
              </h2>
              {group.entries.map((entry) => {
                if (entry.kind === 'event') {
                  return (
                    <HistoryEventMarker
                      key={entry.event.id}
                      event={entry.event}
                      showWorkImages={
                        entry.event.works !== undefined && isPublicDomain(entry.event.works.artistDied, today)
                      }
                    />
                  );
                }
                const { artwork } = entry;
                const category = byId.get(categoryOf(artwork, mode));
                if (!category) return null;
                return (
                  <ArtworkCard
                    key={artwork.id}
                    artwork={artwork}
                    category={category}
                    showImage={shouldShowImage(artwork, today)}
                    onZoom={openZoom}
                  />
                );
              })}
            </section>
          ))}
        </div>

        <CategoryRail {...railProps} />
      </div>

      <dialog
        ref={dialogRef}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
        onClose={() => setZoomed(null)}
        className="m-auto max-h-[94vh] max-w-[96vw] bg-neutral-950 p-0 backdrop:bg-black/85"
      >
        {zoomed?.image && (
          <figure className="relative">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={t('close')}
              className="absolute right-2 top-2 z-10 size-11 rounded-full bg-black/70 text-2xl text-white"
            >
              ×
            </button>
            <Image
              src={`${IMAGE_DIR}/${zoomed.id}.jpg`}
              alt={zoomed.titleZh}
              width={zoomed.image.width}
              height={zoomed.image.height}
              sizes="96vw"
              className="block h-auto max-h-[84vh] w-auto max-w-[94vw]"
            />
            <figcaption className="px-3 py-2 text-xs text-neutral-300">
              {zoomed.titleZh} · {zoomed.artistEn} · {t('creditImage')}
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}

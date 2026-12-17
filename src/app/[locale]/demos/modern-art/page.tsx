import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { buildPageMetadata } from '@/lib/metadata';
import ExhibitionTimeline from '@/presentation/components/demos/modern-art/ExhibitionTimeline';
import ThemeFrame, { SERIF } from '@/presentation/components/demos/modern-art/ThemeFrame';

type Props = { params: Promise<{ locale: string }> };

/** 展覽館整理完成的日期，顯示在標題區。 */
const PUBLISHED_ON = '2026.12.16';

const SOURCES = [
  { key: 'sourceFubon', href: 'https://www.fubonartmuseum.org/DigiGuideTheme' },
  { key: 'sourceToledo', href: 'https://emuseum.toledomuseum.org/' },
  { key: 'sourceToledoPolicy', href: 'https://toledomuseum.org/collection/image-resources' },
  { key: 'sourceHitler', href: 'https://research.calvin.edu/german-propaganda-archive/hitlerpaintings.htm' },
] as const;

const LEGAL = [
  { key: 'lawTaiwan', href: 'https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0070017&flno=30' },
  { key: 'lawUs', href: 'https://www.law.cornell.edu/uscode/text/17/302' },
  { key: 'lawReproduction', href: 'https://en.wikipedia.org/wiki/Bridgeman_Art_Library_v._Corel_Corp.' },
  { key: 'lawMoral', href: null },
] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'modernArt.meta' });

  return buildPageMetadata({
    locale,
    path: '/demos/modern-art',
    title: t('title'),
    description: t('description'),
  });
}

export default async function ModernArtExhibitionPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'modernArt' });
  const linkClass = 'underline underline-offset-2 hover:text-[var(--ma-fg)]';
  const sectionTitleClass = 'mb-1.5 text-[11px] font-medium tracking-wider text-[var(--ma-fg)]/75';

  return (
    <ThemeFrame>
      <header className="mx-auto max-w-6xl px-6 pb-14 pt-28">
        <p className="mb-8 flex flex-wrap gap-x-4 text-xs tracking-wide text-[var(--ma-muted)]">
          <span>{t('eyebrow')}</span>
          <time dateTime={PUBLISHED_ON.replaceAll('.', '-')} className="tabular-nums">
            {PUBLISHED_ON}
          </time>
        </p>
        <h1 className="text-4xl leading-tight sm:text-5xl" style={SERIF}>
          {t('title')}
        </h1>
        <p className="mt-3 text-sm italic text-[var(--ma-muted)]">{t('subtitle')}</p>
        <p className="mt-8 max-w-2xl text-[15px] leading-[1.9] opacity-90">{t('intro')}</p>
        {locale !== 'zh' && <p className="mt-4 text-sm text-[var(--ma-muted)]">{t('enNotice')}</p>}
      </header>

      <div className="border-t border-[var(--ma-line)]">
        <ExhibitionTimeline todayIso={new Date().toISOString()} />
      </div>

      <footer className="border-t border-[var(--ma-line)]">
        <div className="mx-auto max-w-6xl px-6 py-5">
          <details className="group text-[11px] leading-relaxed text-[var(--ma-muted)]">
            <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 rounded-sm select-none opacity-60 transition-opacity hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--ma-muted)] group-open:opacity-90 [&::-webkit-details-marker]:hidden">
              <span
                aria-hidden
                className="inline-flex size-3.5 items-center justify-center rounded-full border border-current text-[9px] leading-none"
              >
                i
              </span>
              <span>{t('colophonSummary')}</span>
              <span aria-hidden className="inline-block text-[10px] transition-transform duration-200 group-open:rotate-180">
                ▾
              </span>
            </summary>

            <div className="mt-4 max-w-3xl space-y-5 border-l border-[var(--ma-line)] pl-4 text-xs leading-relaxed text-[var(--ma-muted)]">
              <section>
                <h2 className={sectionTitleClass}>{t('sourcesTitle')}</h2>
                <ul className="mb-2.5 space-y-1">
                  {SOURCES.map((s) => (
                    <li key={s.key}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        {t(s.key)}
                      </a>
                    </li>
                  ))}
                  <li>{t('sourceDeaths')}</li>
                </ul>
                <p className="mb-1.5">{t('disclaimer')}</p>
                <p>{t('movementNote')}</p>
              </section>

              <section>
                <h2 className={sectionTitleClass}>{t('legalTitle')}</h2>
                <ul className="mb-2.5 space-y-1">
                  {LEGAL.map((l) => (
                    <li key={l.key}>
                      {t(l.key)}
                      {l.href && (
                        <>
                          {' '}
                          <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                            {t('legalLink')}
                          </a>
                        </>
                      )}
                    </li>
                  ))}
                </ul>
                <p className="mb-1.5">{t('legalPolicy')}</p>
                <p>{t('legalNotAdvice')}</p>
              </section>
            </div>
          </details>
        </div>
      </footer>
    </ThemeFrame>
  );
}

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
        <div className="mx-auto max-w-3xl px-6 py-16 text-[13px] leading-relaxed text-[var(--ma-muted)]">
          <h2 className="mb-4 text-lg text-[var(--ma-fg)]" style={SERIF}>
            {t('sourcesTitle')}
          </h2>
          <ul className="mb-4 space-y-1.5">
            {SOURCES.map((s) => (
              <li key={s.key}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {t(s.key)}
                </a>
              </li>
            ))}
            <li>{t('sourceDeaths')}</li>
          </ul>
          <p className="mb-2">{t('disclaimer')}</p>
          <p className="mb-10">{t('movementNote')}</p>

          <h2 className="mb-4 text-lg text-[var(--ma-fg)]" style={SERIF}>
            {t('legalTitle')}
          </h2>
          <ul className="mb-4 space-y-1.5">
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
          <p className="mb-2">{t('legalPolicy')}</p>
          <p>{t('legalNotAdvice')}</p>
        </div>
      </footer>
    </ThemeFrame>
  );
}

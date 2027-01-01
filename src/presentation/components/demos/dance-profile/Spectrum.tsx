'use client';

import { useTranslations } from 'next-intl';
import { sideOf } from './advice';
import type { AxisText } from './content/types';
import type { AxisScore } from './scoring';

/** 離中央超過這個距離，文字改用「明顯偏向」。 */
const STRONG_LEAN = 20;

export default function Spectrum({ text, score }: { text: AxisText; score: AxisScore }) {
  const t = useTranslations('danceProfile');
  const { percentage, balanced } = score;

  if (percentage === null) {
    return (
      <article className="rounded-2xl border border-border p-6">
        <h3 className="font-medium">{text.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{t('undetermined')}</p>
      </article>
    );
  }

  const side = sideOf(percentage, balanced);
  const percent = percentage.toFixed(1);
  const label =
    side === 'balanced'
      ? t('balanced')
      : t(Math.abs(percentage - 50) >= STRONG_LEAN ? 'leanStrong' : 'leanSlight', { side: text[side] });

  return (
    <article className="rounded-2xl border border-border p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-medium">{text.title}</h3>
        <p className="text-sm font-medium text-accent">{label}</p>
      </div>

      <div
        role="img"
        aria-label={t('spectrumAria', { title: text.title, percent, negative: text.negative, positive: text.positive })}
        className="mt-5"
      >
        <div className="relative mx-6 h-8 text-lg font-semibold tabular-nums">
          <span className="absolute -translate-x-1/2" style={{ left: `${percentage}%` }}>
            {percent}%
          </span>
        </div>
        <div className="relative mx-6 h-3 rounded-full bg-gradient-to-r from-[#E2675B] via-muted to-accent">
          {/* 45–55% 平衡區間 */}
          <span className="absolute inset-y-0 left-[45%] w-[10%] bg-foreground/10" />
          <span className="absolute -inset-y-1.5 left-1/2 w-0.5 -translate-x-1/2 bg-foreground/50" />
          <span
            className="absolute top-1/2 size-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-foreground bg-background shadow"
            style={{ left: `${percentage}%` }}
          />
        </div>
        <div className="mt-4 grid grid-cols-[1fr_auto_1fr] text-sm">
          <span>{text.negative}</span>
          <span className="text-xs text-muted-foreground">{t('midpoint')}</span>
          <span className="text-right">{text.positive}</span>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-foreground/75">{text.reading[side]}</p>
    </article>
  );
}

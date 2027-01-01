'use client';

import { useTranslations } from 'next-intl';
import { toggleRank } from './quizState';
import { isAnswered } from './scoring';
import { OPTION_IDS, RANKS, type OptionId, type Picks } from './types';

type Props = {
  options: Record<OptionId, string>;
  picks: Picks;
  onChange: (picks: Picks) => void;
};

/** 每個選項各自選 1–4，可以同順位，也可以不選。 */
export default function RankingList({ options, picks, onChange }: Props) {
  const t = useTranslations('danceProfile');

  return (
    <div>
      <ul className="space-y-3">
        {OPTION_IDS.map((option) => (
          <li
            key={option}
            role="group"
            aria-label={options[option]}
            className={`flex flex-col gap-3 rounded-2xl border p-4 transition-colors sm:flex-row sm:items-center sm:justify-between sm:gap-5 ${
              picks[option] ? 'border-accent bg-accent/5' : 'border-border'
            }`}
          >
            <span className="text-[15px] leading-relaxed">{options[option]}</span>
            <span className="flex shrink-0 gap-2">
              {RANKS.map((rank) => (
                <button
                  key={rank}
                  type="button"
                  aria-label={t('rankLabel', { rank })}
                  aria-pressed={picks[option] === rank}
                  onClick={() => onChange(toggleRank(picks, option, rank))}
                  className="size-11 rounded-full border border-border text-sm font-medium tabular-nums transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-white"
                >
                  {rank}
                </button>
              ))}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex min-h-11 items-center justify-end text-sm text-muted-foreground">
        {isAnswered(picks) && (
          <button type="button" onClick={() => onChange({})} className="min-h-11 underline-offset-4 hover:text-accent hover:underline">
            {t('clearRanking')}
          </button>
        )}
      </div>
    </div>
  );
}

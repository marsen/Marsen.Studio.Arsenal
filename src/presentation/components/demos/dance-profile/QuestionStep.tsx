'use client';

import { useEffect, useRef } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { CONTENT } from './content';
import { QUESTION_COUNT, toggleRank, type QuizState } from './quizState';
import RankingList from './RankingList';
import { isAnswered } from './scoring';
import { OPTION_IDS, type Picks } from './types';
import { PRIMARY_BUTTON, SECONDARY_BUTTON } from './ui';
import { DIFFICULTY_QUESTION_IDS, QUESTION_WEIGHTS } from './weights';

const HINTS = { ranking: 'hintRanking', single: 'hintSingle', multiple: 'hintMultiple' } as const;
const DIFFICULTY_HINTS = {
  ranking: 'hintRankingDifficulty',
  single: 'hintSingleDifficulty',
  multiple: 'hintMultipleDifficulty',
} as const;

type Props = { state: QuizState; onChange: (state: QuizState) => void };

export default function QuestionStep({ state, onChange }: Props) {
  const t = useTranslations('danceProfile');
  const locale = useLocale() === 'zh' ? 'zh' : 'en';
  const headingRef = useRef<HTMLHeadingElement>(null);
  const { index, mode, answers } = state;
  const { id } = QUESTION_WEIGHTS[index];
  const text = CONTENT[locale].questions[index];
  const asksDifficulty = DIFFICULTY_QUESTION_IDS.includes(id);
  const picks = answers[id] ?? {};
  const isLast = index === QUESTION_COUNT - 1;
  const progress = t('progress', { current: index + 1, total: QUESTION_COUNT });

  // 換題會重新掛載，把焦點帶到題目，鍵盤與螢幕閱讀器才接得上
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  const setPicks = (next: Picks) => onChange({ ...state, answers: { ...answers, [id]: next } });

  const goNext = () => {
    if (!isLast) return onChange({ ...state, index: index + 1 });
    // 存檔若有缺題，帶回第一個沒完成的題目
    const missing = QUESTION_WEIGHTS.findIndex((q) => !isAnswered(answers[q.id]));
    onChange(missing === -1 ? { ...state, phase: 'result' } : { ...state, index: missing });
  };

  return (
    <div className="mx-auto max-w-2xl pb-16 pt-16">
      <div className="flex items-center justify-between gap-4 text-sm text-muted-foreground">
        <span className="tabular-nums">{progress}</span>
        <button
          type="button"
          onClick={() => onChange({ ...state, phase: 'intro' })}
          className="min-h-11 underline-offset-4 hover:text-accent hover:underline"
        >
          {t('backToIntro')}
        </button>
      </div>
      <div
        role="progressbar"
        aria-label={progress}
        aria-valuemin={0}
        aria-valuemax={QUESTION_COUNT}
        aria-valuenow={index + 1}
        className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted"
      >
        <div
          className="h-full rounded-full bg-accent"
          style={{ width: `${((index + 1) / QUESTION_COUNT) * 100}%` }}
        />
      </div>

      <h1
        ref={headingRef}
        tabIndex={-1}
        className="font-display mt-8 text-2xl font-bold leading-snug tracking-tight outline-none sm:text-3xl"
      >
        {text.prompt}
      </h1>
      <p className={`mt-3 text-sm leading-relaxed ${asksDifficulty ? 'font-medium text-accent' : 'text-muted-foreground'}`}>
        {t((asksDifficulty ? DIFFICULTY_HINTS : HINTS)[mode])}
      </p>

      <div className="mt-6">
        {mode === 'ranking' ? (
          <RankingList options={text.options} picks={picks} onChange={setPicks} />
        ) : (
          <div role={mode === 'single' ? 'radiogroup' : 'group'} aria-label={text.prompt} className="space-y-3">
            {OPTION_IDS.map((option) => (
              <label
                key={option}
                className="flex min-h-16 cursor-pointer items-center gap-4 rounded-2xl border border-border p-4 text-[15px] leading-relaxed transition-colors hover:border-accent/50 has-checked:border-accent has-checked:bg-accent/5 has-focus-visible:outline-2 has-focus-visible:outline-accent"
              >
                <input
                  type={mode === 'single' ? 'radio' : 'checkbox'}
                  name={`question-${id}`}
                  checked={picks[option] !== undefined}
                  onChange={() => setPicks(mode === 'single' ? { [option]: 1 } : toggleRank(picks, option, 1))}
                  className="size-5 shrink-0 accent-accent"
                />
                <span>{text.options[option]}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="mt-8 flex items-center justify-between gap-3">
        <button
          type="button"
          className={SECONDARY_BUTTON}
          disabled={index === 0}
          onClick={() => onChange({ ...state, index: index - 1 })}
        >
          {t('previous')}
        </button>
        <button type="button" className={PRIMARY_BUTTON} disabled={!isAnswered(picks)} onClick={goNext}>
          {t(isLast ? 'finish' : 'next')}
        </button>
      </div>
    </div>
  );
}

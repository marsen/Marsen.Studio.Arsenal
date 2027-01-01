'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import GlossyHeroBanner from '../../layouts/GlossyHeroBanner';
import Badge from './Badge';
import ConfirmReset from './ConfirmReset';
import { answeredCount, DEMO_STATE, hasOwnAnswers, INITIAL_STATE, MODES, QUESTION_COUNT, type QuizState } from './quizState';
import { ARCHETYPE_CORNERS } from './scoring';
import type { Mode } from './types';
import { PRIMARY_BUTTON, SECONDARY_BUTTON } from './ui';

type Props = { state: QuizState; onChange: (state: QuizState) => void };
type Pending = { message: string; next: QuizState };

const MODE_TEXT = {
  ranking: { label: 'modeRanking', description: 'modeRankingDesc' },
  single: { label: 'modeSingle', description: 'modeSingleDesc' },
  multiple: { label: 'modeMultiple', description: 'modeMultipleDesc' },
} as const;

export default function Intro({ state, onChange }: Props) {
  const t = useTranslations('danceProfile');
  const [pending, setPending] = useState<Pending | null>(null);
  const inProgress = hasOwnAnswers(state);
  const count = answeredCount(state);

  /** 會蓋掉使用者答案的動作一律先問。 */
  const replaceWith = (next: QuizState, message: string) => {
    if (inProgress) setPending({ message, next });
    else onChange(next);
  };

  const selectMode = (mode: Mode) => {
    if (mode !== state.mode) replaceWith({ ...INITIAL_STATE, mode }, t('confirmMode'));
  };

  return (
    <div className="pb-20">
      <GlossyHeroBanner>
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm text-muted-foreground">{t('subtitle')}</p>
          <h1 className="font-display mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">{t('title')}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-foreground/80">{t('intro')}</p>
          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-4 gap-3 sm:grid-cols-8">
            {ARCHETYPE_CORNERS.map(({ id }) => (
              <Badge key={id} id={id} className="w-full" />
            ))}
          </div>
        </div>
      </GlossyHeroBanner>

      <div className="mx-auto mt-12 max-w-2xl space-y-8">
        <fieldset>
          <legend className="font-display text-2xl font-bold tracking-tight">{t('modeTitle')}</legend>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {MODES.map((mode) => (
              <label
                key={mode}
                className="cursor-pointer rounded-2xl border border-border p-5 transition-colors hover:border-accent/50 has-checked:border-accent has-checked:bg-accent/5 has-focus-visible:outline-2 has-focus-visible:outline-accent"
              >
                <input
                  type="radio"
                  name="mode"
                  value={mode}
                  checked={state.mode === mode}
                  onChange={() => selectMode(mode)}
                  className="sr-only"
                />
                <span className="block font-medium">{t(MODE_TEXT[mode].label)}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{t(MODE_TEXT[mode].description)}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {pending ? (
          <ConfirmReset
            message={pending.message}
            onCancel={() => setPending(null)}
            onConfirm={() => {
              setPending(null);
              onChange(pending.next);
            }}
          />
        ) : (
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {inProgress ? (
              <>
                <button
                  type="button"
                  className={PRIMARY_BUTTON}
                  onClick={() => onChange({ ...state, phase: count === QUESTION_COUNT ? 'result' : 'quiz' })}
                >
                  {count === QUESTION_COUNT ? t('viewResult') : t('continue', { count, total: QUESTION_COUNT })}
                </button>
                <button
                  type="button"
                  className={SECONDARY_BUTTON}
                  onClick={() => replaceWith({ ...INITIAL_STATE, mode: state.mode, phase: 'quiz' }, t('confirmRestart'))}
                >
                  {t('restart')}
                </button>
              </>
            ) : (
              <button
                type="button"
                className={PRIMARY_BUTTON}
                onClick={() => onChange({ ...INITIAL_STATE, mode: state.mode, phase: 'quiz' })}
              >
                {t('start')}
              </button>
            )}
            <button type="button" className={SECONDARY_BUTTON} onClick={() => replaceWith(DEMO_STATE, t('confirmDemo'))}>
              {t('loadDemo')}
            </button>
          </div>
        )}

        <div className="space-y-1 text-xs leading-relaxed text-muted-foreground">
          <p>{t('disclaimer')}</p>
          <p>{t('credit')}</p>
        </div>
      </div>
    </div>
  );
}

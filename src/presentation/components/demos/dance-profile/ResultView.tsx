'use client';

import { useMemo, useState, type ReactNode } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import Block from '../../layouts/Block';
import GlossyHeroBanner from '../../layouts/GlossyHeroBanner';
import { buildAdvice, sideOf, toPercentages, type PracticeAdvice } from './advice';
import ArchetypeDetails from './ArchetypeDetails';
import Badge from './Badge';
import ConfirmReset from './ConfirmReset';
import { CONTENT } from './content';
import OctantCube from './OctantCube';
import { INITIAL_STATE, type QuizState } from './quizState';
import { computeProfile, computeTrail, scorePoles, topPoles, type Pole } from './scoring';
import ShareResult from './ShareResult';
import Spectrum from './Spectrum';
import { AXES, type ArchetypeId } from './types';
import { PRIMARY_BUTTON, SECONDARY_BUTTON } from './ui';
import { QUESTION_WEIGHTS } from './weights';

type Props = { state: QuizState; onChange: (state: QuizState) => void };

const SPLIT_KEYS = { x: 'splitX', y: 'splitY', z: 'splitZ' } as const;
const HEADING = 'font-display text-3xl font-bold tracking-tight';
const DETAILS_ID = 'dance-archetype-details';
const LEAD = 'mt-2 text-sm leading-relaxed text-muted-foreground';

function NameButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-controls={DETAILS_ID}
      onClick={onClick}
      className="inline-flex min-h-11 items-center font-medium text-accent underline underline-offset-4 hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-accent"
    >
      {children}
    </button>
  );
}

export default function ResultView({ state, onChange }: Props) {
  const t = useTranslations('danceProfile');
  const locale = useLocale() === 'zh' ? 'zh' : 'en';
  const content = CONTENT[locale];
  const { axes, archetype, nearby, blend, trail } = useMemo(
    () => ({
      ...computeProfile(QUESTION_WEIGHTS, state.answers, state.mode),
      trail: computeTrail(QUESTION_WEIGHTS, state.answers, state.mode),
      blend: topPoles(scorePoles(QUESTION_WEIGHTS, state.answers, state.mode)),
    }),
    [state.answers, state.mode],
  );
  const [selected, setSelected] = useState(archetype);
  const [confirming, setConfirming] = useState(false);

  const profile = content.archetypes[archetype];
  const otherName = CONTENT[locale === 'zh' ? 'en' : 'zh'].archetypes[archetype].name;
  const advice = buildAdvice(axes);
  const strongest = advice[0];
  const splitText = ({ axis, split }: PracticeAdvice) => t(SPLIT_KEYS[axis], split);

  const nameOf = (id: ArchetypeId) => content.archetypes[id].name;
  const nearestNames = { first: nameOf(archetype), second: nameOf(nearby[0]), third: nameOf(nearby[1]) };
  const plain = (chunks: string) => chunks;

  const describeBlend = ([first, second]: [Pole, Pole]) => {
    const a = content.axes[first.axis].pole[first.side];
    const b = content.axes[second.axis].pole[second.side];
    return first.axis === second.axis
      ? t('blendOpposite', { nameA: a.name, nameB: b.name, habitA: a.habit, habitB: b.habit })
      : t('blend', { habitA: a.habit, habitB: b.habit });
  };
  const blendSentence = blend && describeBlend(blend);

  const heading = t('shareHeading', { name: `${profile.name} ${otherName}` });
  const list = (items: string[]) => items.map((item) => `- ${item}`).join('\n');
  const shareText = [
    ...(state.demo ? [`[${t('demoMode')}]`] : []),
    heading,
    profile.tagline,
    t.markup('nearest', { ...nearestNames, a: plain, b: plain, c: plain }),
    '',
    t('spectrumTitle'),
    ...AXES.map((axis) => {
      const text = content.axes[axis];
      const { percentage, balanced } = axes[axis];
      if (percentage === null) return `- ${text.title}: ${t('undetermined')}`;
      const side = sideOf(percentage, balanced);
      const result = side === 'balanced' ? t('balanced') : t('leanSlight', { side: text[side] });
      return `- ${text.negative} ↔ ${text.positive}: ${percentage.toFixed(1)}% (${result})`;
    }),
    ...(blendSentence ? ['', t('blendTitle'), blendSentence] : []),
    ...(['traits', 'strengths', 'blindSpots', 'practice'] as const).flatMap((s) => ['', t(s), list(profile[s])]),
    '',
    t('adviceTitle'),
    list(advice.map((item) => `${splitText(item)} ${content.axes[item.axis].tip[item.side]}`)),
    '',
    t('disclaimer'),
  ].join('\n');

  const restart = () => onChange({ ...INITIAL_STATE, mode: state.mode });

  return (
    <div>
      <GlossyHeroBanner contentClassName="relative mx-auto max-w-7xl px-6 py-10 md:py-24">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 text-center md:flex-row md:gap-14 md:text-left">
          <Badge id={archetype} title={profile.name} className="w-32 shrink-0 md:w-72" />
          <div>
            {state.demo && (
              <p className="mb-4 text-sm text-muted-foreground">
                <span className="mr-2 inline-block rounded-full bg-[#FFD66B] px-3 py-1 text-xs font-semibold text-[#27203A]">
                  {t('demoMode')}
                </span>
                {t('demoNote')}
              </p>
            )}
            <p className="text-sm text-muted-foreground">{t('yourType')}</p>
            <h1 className="font-display mt-2 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">{profile.name}</h1>
            <p className="mt-1 text-lg text-foreground/70">{otherName}</p>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-foreground/90">{profile.tagline}</p>
          </div>
        </div>
      </GlossyHeroBanner>

      <Block>
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <h2 className={HEADING}>{t('cubeTitle')}</h2>
            <p className={LEAD}>{t('cubeIntro')}</p>
          </div>
          <div className="mt-4">
            <OctantCube
              percentages={toPercentages(axes)}
              trail={trail}
              archetype={archetype}
              selected={selected}
              onSelect={setSelected}
              detailsId={DETAILS_ID}
            />
          </div>
          <p className="mt-4 text-center text-[15px]">
            {t.rich('nearest', {
              ...nearestNames,
              a: (chunks) => <NameButton onClick={() => setSelected(archetype)}>{chunks}</NameButton>,
              b: (chunks) => <NameButton onClick={() => setSelected(nearby[0])}>{chunks}</NameButton>,
              c: (chunks) => <NameButton onClick={() => setSelected(nearby[1])}>{chunks}</NameButton>,
            })}
          </p>
          <section id={DETAILS_ID} className="mt-8 border-t border-border pt-10">
            <div aria-live="polite">
              <h3 className="font-display text-2xl font-bold tracking-tight">{nameOf(selected)}</h3>
              <p className="mt-2 text-lg leading-relaxed">{content.archetypes[selected].tagline}</p>
            </div>
            <div className="mt-8">
              <ArchetypeDetails text={content.archetypes[selected]} />
            </div>
          </section>
        </div>
      </Block>

      <Block tone="ghost">
        <div className="mx-auto max-w-4xl">
          <h2 className={HEADING}>{t('spectrumTitle')}</h2>
          <p className={LEAD}>{t('spectrumIntro')}</p>
          <div className="mt-8 space-y-4 [&>article]:bg-background">
            {AXES.map((axis) => (
              <Spectrum key={axis} text={content.axes[axis]} score={axes[axis]} />
            ))}
          </div>
          {blendSentence && (
            <div className="mt-12">
              <h3 className="font-display text-2xl font-bold tracking-tight">{t('blendTitle')}</h3>
              <p className="mt-3 text-lg leading-relaxed">{blendSentence}</p>
              <p className={LEAD}>{t('blendNote')}</p>
            </div>
          )}
        </div>
      </Block>

      <Block>
        <div className="mx-auto max-w-4xl">
          <h2 className={HEADING}>{t('adviceTitle')}</h2>
          <p className={LEAD}>{t('adviceIntro')}</p>
          <ol className="mt-8 divide-y divide-border">
            {advice.map((item) => (
              <li key={item.axis} className="grid gap-2 py-6 md:grid-cols-[1fr_2fr] md:gap-8">
                <h3 className="font-medium">
                  {item.side === 'balanced' ? t('balanced') : content.axes[item.axis][item.side]}
                  <span className="mt-1 block text-sm font-normal text-muted-foreground">{content.axes[item.axis].title}</span>
                </h3>
                <div className="space-y-2 text-[15px] leading-relaxed">
                  <p className="font-medium text-accent">{splitText(item)}</p>
                  <p className="text-foreground/80">{content.axes[item.axis].tip[item.side]}</p>
                </div>
              </li>
            ))}
            {strongest && strongest.side !== 'balanced' && (
              <li className="grid gap-2 py-6 md:grid-cols-[1fr_2fr] md:gap-8">
                <h3 className="font-medium">{t('stretchTitle')}</h3>
                <p className="text-[15px] leading-relaxed text-foreground/80">
                  {content.axes[strongest.axis].stretch[strongest.side]}
                </p>
              </li>
            )}
          </ol>
        </div>
      </Block>

      <Block tone="ghost">
        <div className="mx-auto max-w-4xl space-y-10">
          <div>
            <h2 className={`${HEADING} mb-6`}>{t('shareTitle')}</h2>
            <ShareResult title={heading} text={shareText} />
          </div>
          {confirming ? (
            <ConfirmReset message={t('confirmRestart')} onConfirm={restart} onCancel={() => setConfirming(false)} />
          ) : state.demo ? (
            <button type="button" className={PRIMARY_BUTTON} onClick={restart}>
              {t('takeTest')}
            </button>
          ) : (
            <div className="flex flex-wrap gap-3">
              <button type="button" className={SECONDARY_BUTTON} onClick={() => onChange({ ...state, phase: 'quiz', index: 0 })}>
                {t('reviewAnswers')}
              </button>
              <button type="button" className={SECONDARY_BUTTON} onClick={() => setConfirming(true)}>
                {t('restart')}
              </button>
            </div>
          )}
          <div className="space-y-1 text-xs leading-relaxed text-muted-foreground">
            <p>{t('disclaimer')}</p>
            <p>{t('credit')}</p>
          </div>
        </div>
      </Block>
    </div>
  );
}

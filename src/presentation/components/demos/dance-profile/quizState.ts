import { DEMO_ANSWERS } from './demoAnswers';
import { isAnswered } from './scoring';
import { OPTION_IDS, RANKS, type Answers, type Mode, type OptionId, type Picks, type Rank } from './types';
import { QUESTION_WEIGHTS } from './weights';

export type Phase = 'intro' | 'quiz' | 'result';
export type QuizState = { phase: Phase; mode: Mode; index: number; answers: Answers; demo: boolean };

export const MODES: Mode[] = ['ranking', 'single', 'multiple'];
export const QUESTION_COUNT = QUESTION_WEIGHTS.length;

export const INITIAL_STATE: QuizState = { phase: 'intro', mode: 'ranking', index: 0, answers: {}, demo: false };

export const DEMO_STATE: QuizState = {
  phase: 'result',
  mode: 'ranking',
  index: 0,
  answers: DEMO_ANSWERS,
  demo: true,
};

export function answeredCount({ answers }: Pick<QuizState, 'answers'>): number {
  return QUESTION_WEIGHTS.filter(({ id }) => isAnswered(answers[id])).length;
}

/** 使用者自己填過的答案；Demo 答案不算，清掉不需要提示。 */
export function hasOwnAnswers({ answers, demo }: QuizState): boolean {
  return !demo && Object.values(answers).some((picks) => isAnswered(picks));
}

/** 設定某個選項的順位；再點一次同一個順位就取消。 */
export function toggleRank(picks: Picks, option: OptionId, rank: Rank): Picks {
  const { [option]: current, ...rest } = picks;
  return current === rank ? rest : { ...rest, [option]: rank };
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

function isValidPicks(value: unknown, mode: Mode): value is Picks {
  if (!isRecord(value)) return false;
  const entries = Object.entries(value);
  if (mode === 'single' && entries.length > 1) return false;
  const ranks: unknown[] = mode === 'ranking' ? RANKS : [1];
  return entries.every(([option, rank]) => OPTION_IDS.some((o) => o === option) && ranks.includes(rank));
}

/** 還原存檔；格式不符就從頭開始，避免舊資料或損壞資料讓頁面出錯。 */
export function parseState(raw: string | null): QuizState {
  if (!raw) return INITIAL_STATE;
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch (error) {
    if (error instanceof SyntaxError) return INITIAL_STATE;
    throw error;
  }
  if (!isRecord(data) || !isRecord(data.answers)) return INITIAL_STATE;
  const mode = MODES.find((m) => m === data.mode);
  if (!mode) return INITIAL_STATE;

  const answers: Answers = {};
  for (const { id } of QUESTION_WEIGHTS) {
    const picks = data.answers[id];
    if (isValidPicks(picks, mode)) answers[id] = picks;
  }

  const complete = answeredCount({ answers }) === QUESTION_COUNT;
  const phase: Phase = data.phase === 'result' ? (complete ? 'result' : 'quiz') : data.phase === 'quiz' ? 'quiz' : 'intro';
  const index =
    typeof data.index === 'number' && Number.isInteger(data.index)
      ? Math.min(QUESTION_COUNT - 1, Math.max(0, data.index))
      : 0;
  return { phase, mode, index, answers, demo: data.demo === true };
}

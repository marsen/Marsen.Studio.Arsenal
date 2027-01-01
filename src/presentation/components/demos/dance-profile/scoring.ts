import {
  AXES,
  OPTION_IDS,
  type Answers,
  type ArchetypeId,
  type Axis,
  type Mode,
  type OptionId,
  type Picks,
  type QuestionWeights,
  type Rank,
  type Weight,
} from './types';

/** 排序模式第 1 到第 4 順位的分數，也就是有多像自己；沒選是 0，所以第 4 順位和沒選不同。 */
const RANK_POINTS: Record<Rank, number> = { 1: 4, 2: 3, 3: 2, 4: 1 };
/** 單選和複選每題的總分，由選到的選項平分，選得多不會比較重。用 12 是為了讓 1–4 個都能整除。 */
const CHOICE_POINTS = 12;

const BALANCED_MIN = 45;
const BALANCED_MAX = 55;
const CENTER = 50;
/** 偏離亂填幾個標準差算明顯：2 個標準差約落在 88%（或 12%）。越小，點越靠外。 */
const LEAN_SCALE = 2;

/** 八個角落。順序有意義：距離相同時取前面的，也就是剛好 50% 的軸固定歸到正向。 */
export const ARCHETYPE_CORNERS: { id: ArchetypeId; corner: Weight }[] = [
  { id: 'architect', corner: { x: 1, y: 1, z: 1 } },
  { id: 'tactician', corner: { x: 1, y: 1, z: -1 } },
  { id: 'inventor', corner: { x: 1, y: -1, z: 1 } },
  { id: 'catalyst', corner: { x: 1, y: -1, z: -1 } },
  { id: 'craftsman', corner: { x: -1, y: 1, z: 1 } },
  { id: 'synchronizer', corner: { x: -1, y: 1, z: -1 } },
  { id: 'free-spirit', corner: { x: -1, y: -1, z: 1 } },
  { id: 'jammer', corner: { x: -1, y: -1, z: -1 } },
];

export type AxisScore = {
  score: number;
  /** 0–100，傾向有多明顯；題庫在這一軸沒有權重時為 null，代表無法判定。 */
  percentage: number | null;
  balanced: boolean;
};

export type Percentages = Record<Axis, number | null>;
export type ProfileResult = {
  axes: Record<Axis, AxisScore>;
  archetype: ArchetypeId;
  /** 距離第二、第三近的原型。 */
  nearby: [ArchetypeId, ArchetypeId];
};

export type PoleSide = 'negative' | 'positive';
/** 六個端點之一，例如 y 軸的 positive 是「結構」。 */
export type Pole = { axis: Axis; side: PoleSide; percentage: number | null };

const POLE_SIDES: PoleSide[] = ['positive', 'negative'];

export function isAnswered(picks: Picks = {}): boolean {
  return Object.keys(picks).length > 0;
}

/** 某個選項在這題拿到的分數，沒選是 0。 */
export function pointsFor(picks: Picks, option: OptionId, mode: Mode): number {
  const rank = picks[option];
  if (!rank) return 0;
  return mode === 'ranking' ? RANK_POINTS[rank] : CHOICE_POINTS / Object.keys(picks).length;
}

export function scoreAxis(questions: QuestionWeights[], answers: Answers, mode: Mode, axis: Axis): number {
  return questions.reduce((total, { id, weights }) => {
    const picks = answers[id] ?? {};
    return total + OPTION_IDS.reduce((sum, o) => sum + weights[o][axis] * pointsFor(picks, o, mode), 0);
  }, 0);
}

/** 一題照同樣的填法隨便亂填（同一組分數隨機分給四個選項）時，分數的平均與變異數。 */
function chance({ weights }: QuestionWeights, picks: Picks, mode: Mode, axis: Axis): { mean: number; variance: number } {
  const count = OPTION_IDS.length;
  const values = OPTION_IDS.map((option) => weights[option][axis]);
  const points = OPTION_IDS.map((option) => pointsFor(picks, option, mode));
  const average = (numbers: number[]) => numbers.reduce((sum, n) => sum + n, 0) / count;
  const spread = (numbers: number[]) => numbers.reduce((sum, n) => sum + (n - average(numbers)) ** 2, 0);
  return {
    mean: count * average(values) * average(points),
    variance: (spread(values) * spread(points)) / (count - 1),
  };
}

/**
 * 和亂填相比偏了多少。不用理論滿分當基準，因為正常作答到不了，所有人都會擠在 50% 附近；
 * 扣掉亂填的平均，也順便抵銷題庫正負權重數量不同的偏差。
 */
function measureAxis(questions: QuestionWeights[], answers: Answers, mode: Mode, axis: Axis) {
  let mean = 0;
  let variance = 0;
  for (const question of questions) {
    const expected = chance(question, answers[question.id] ?? {}, mode, axis);
    mean += expected.mean;
    variance += expected.variance;
  }
  const score = scoreAxis(questions, answers, mode, axis);
  return { score, deviation: score - mean, spread: Math.sqrt(variance) };
}

/** 這一軸在題庫裡完全沒有權重，就無法判定。 */
function hasWeights(questions: QuestionWeights[], axis: Axis): boolean {
  return questions.some(({ weights }) => OPTION_IDS.some((option) => weights[option][axis] !== 0));
}

/** 換算成 0–100：50 是沒有傾向，離得越遠傾向越明顯，但不會真的碰到 0 或 100。 */
export function toPercentage(deviation: number, spread: number): number {
  if (spread === 0) return CENTER;
  return CENTER + CENTER * Math.tanh(deviation / spread / LEAN_SCALE);
}

export function isBalanced(percentage: number | null): boolean {
  return percentage !== null && percentage >= BALANCED_MIN && percentage <= BALANCED_MAX;
}

/** 依三維歐氏距離由近到遠排列；無法判定的軸以中央點計算，不影響其他軸。 */
export function rankArchetypes(percentages: Percentages): ArchetypeId[] {
  const distance = (corner: Weight) =>
    Math.hypot(...AXES.map((axis) => (percentages[axis] ?? CENTER) - (corner[axis] > 0 ? 100 : 0)));

  return [...ARCHETYPE_CORNERS].sort((a, b) => distance(a.corner) - distance(b.corner)).map(({ id }) => id);
}

export function nearestArchetype(percentages: Percentages): ArchetypeId {
  return rankArchetypes(percentages)[0];
}

/** 只看某一端：指向該端的權重算 1，其餘算 0。 */
function towardPole(questions: QuestionWeights[], side: PoleSide): QuestionWeights[] {
  const sign = side === 'positive' ? 1 : -1;
  const only = ({ x, y, z }: Weight): Weight => ({
    x: x === sign ? 1 : 0,
    y: y === sign ? 1 : 0,
    z: z === sign ? 1 : 0,
  });
  return questions.map(({ id, weights: { A, B, C, D } }) => ({
    id,
    weights: { A: only(A), B: only(B), C: only(C), D: only(D) },
  }));
}

/** 六個端點各自計分，對立的兩端互不抵銷。順序固定為 x+、y+、z+、x−、y−、z−，同分時以此為準。 */
export function scorePoles(questions: QuestionWeights[], answers: Answers, mode: Mode): Pole[] {
  return POLE_SIDES.flatMap((side) => {
    const poleQuestions = towardPole(questions, side);
    return AXES.map((axis) => {
      const { deviation, spread } = measureAxis(poleQuestions, answers, mode, axis);
      return { axis, side, percentage: hasWeights(poleQuestions, axis) ? toPercentage(deviation, spread) : null };
    });
  });
}

/** 分數最高的兩個端點；可判定的不到兩個時回傳 null。 */
export function topPoles(poles: Pole[]): [Pole, Pole] | null {
  const [first, second] = poles
    .filter((pole): pole is Pole & { percentage: number } => pole.percentage !== null)
    .sort((a, b) => b.percentage - a.percentage);
  return second ? [first, second] : null;
}

export function computeProfile(questions: QuestionWeights[], answers: Answers, mode: Mode): ProfileResult {
  const scoreFor = (axis: Axis): AxisScore => {
    const { score, deviation, spread } = measureAxis(questions, answers, mode, axis);
    const percentage = hasWeights(questions, axis) ? toPercentage(deviation, spread) : null;
    return { score, percentage, balanced: isBalanced(percentage) };
  };
  const axes = { x: scoreFor('x'), y: scoreFor('y'), z: scoreFor('z') };
  const [archetype, second, third] = rankArchetypes({
    x: axes.x.percentage,
    y: axes.y.percentage,
    z: axes.z.percentage,
  });

  return { axes, archetype, nearby: [second, third] };
}

/**
 * 從中心出發，每答一題走一步，最後一步就是 computeProfile 的位置。
 * 每一步都用整份作答的標準差換算，走過的路才不會因為題數變多而重新縮放。
 */
export function computeTrail(questions: QuestionWeights[], answers: Answers, mode: Mode): Percentages[] {
  const pathFor = (axis: Axis): (number | null)[] => {
    const { spread } = measureAxis(questions, answers, mode, axis);
    const known = hasWeights(questions, axis);
    return Array.from({ length: questions.length + 1 }, (_, count) =>
      known ? toPercentage(measureAxis(questions.slice(0, count), answers, mode, axis).deviation, spread) : null,
    );
  };
  const [x, y, z] = AXES.map(pathFor);
  return x.map((value, i) => ({ x: value, y: y[i], z: z[i] }));
}

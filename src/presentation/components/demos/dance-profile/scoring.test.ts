import { describe, expect, it } from 'vitest';
import { DEMO_ANSWERS } from './demoAnswers';
import { MODES } from './quizState';
import {
  ARCHETYPE_CORNERS,
  computeProfile,
  computeTrail,
  isAnswered,
  isBalanced,
  nearestArchetype,
  pointsFor,
  rankArchetypes,
  scoreAxis,
  scorePoles,
  topPoles,
  toPercentage,
  type Pole,
  type PoleSide,
} from './scoring';
import {
  AXES,
  OPTION_IDS,
  RANKS,
  type Answers,
  type Axis,
  type Mode,
  type Picks,
  type QuestionWeights,
  type Weight,
} from './types';
import { QUESTION_WEIGHTS } from './weights';

const QUESTIONS: QuestionWeights[] = [
  {
    id: 1,
    weights: {
      A: { x: 1, y: -1, z: 0 },
      B: { x: 0, y: 1, z: 0 },
      C: { x: -1, y: 0, z: 0 },
      D: { x: 0, y: 1, z: 0 },
    },
  },
  {
    id: 2,
    weights: {
      A: { x: 1, y: 0, z: 0 },
      B: { x: 1, y: 0, z: 0 },
      C: { x: 0, y: -1, z: 0 },
      D: { x: -1, y: 0, z: 0 },
    },
  },
];

/** 某個模式一題所有可能的作答。 */
function allPicks(mode: Mode): Picks[] {
  if (mode === 'single') return OPTION_IDS.map((option) => ({ [option]: 1 }));
  const ranks = mode === 'ranking' ? RANKS : RANKS.slice(0, 1);
  return OPTION_IDS.reduce<Picks[]>(
    (all, option) => all.flatMap((picks) => [picks, ...ranks.map((rank) => ({ ...picks, [option]: rank }))]),
    [{}],
  ).filter((picks) => isAnswered(picks));
}

/** 每題從所有作答中挑出分數最高或最低的，代表立場完全一致的人。 */
function extremeAnswers(mode: Mode, axis: Axis, direction: 1 | -1, questions = QUESTION_WEIGHTS): Answers {
  const candidates = allPicks(mode);
  return Object.fromEntries(
    questions.map((question) => {
      const score = (picks: Picks) => direction * scoreAxis([question], { [question.id]: picks }, mode, axis);
      return [question.id, candidates.reduce((best, c) => (score(c) > score(best) ? c : best))];
    }),
  );
}

describe('pointsFor', () => {
  const points = (picks: Picks, mode: Mode = 'ranking') => OPTION_IDS.map((option) => pointsFor(picks, option, mode));

  it('應該讓第 1 到第 4 順位拿 4、3、2、1，沒選拿 0', () => {
    expect(points({ A: 1, B: 2, C: 3, D: 4 })).toEqual([4, 3, 2, 1]);
    expect(points({ A: 1 })).toEqual([4, 0, 0, 0]);
  });

  it('應該讓同順位拿一樣的分數', () => {
    expect(points({ A: 1, B: 2, C: 2, D: 2 })).toEqual([4, 3, 3, 3]);
  });

  it('應該讓第四個選項排第 3 順位和不選的意義不同', () => {
    expect(points({ A: 1, B: 2, C: 2, D: 3 })).toEqual([4, 3, 3, 2]);
    expect(points({ A: 1, B: 2, C: 2 })).toEqual([4, 3, 3, 0]);
  });

  it('應該讓單選和複選平分該題分數', () => {
    expect(points({ B: 1 }, 'single')).toEqual([0, 12, 0, 0]);
    expect(points({ A: 1, C: 1, D: 1 }, 'multiple')).toEqual([4, 0, 4, 4]);
  });
});

describe('scoreAxis', () => {
  it('應該以分數乘上權重並累加所有題目', () => {
    const answers: Answers = { 1: { A: 1, B: 2, C: 3, D: 4 }, 2: { D: 1, C: 2, B: 3, A: 4 } };
    expect(scoreAxis(QUESTIONS, answers, 'ranking', 'x')).toBe(4 - 2 + (-4 + 2 + 1));
    expect(scoreAxis(QUESTIONS, answers, 'ranking', 'y')).toBe(-4 + 3 + 1 - 3);
  });

  it('應該略過沒作答的題目', () => {
    expect(scoreAxis(QUESTIONS, { 1: {} }, 'ranking', 'y')).toBe(0);
  });
});

describe('isAnswered', () => {
  it('應該至少選一個才算完成', () => {
    expect(isAnswered(undefined)).toBe(false);
    expect(isAnswered({})).toBe(false);
    expect(isAnswered({ B: 2 })).toBe(true);
  });
});

/** 四個選項的 24 種排列，代表同一種填法亂填的所有可能。 */
const PERMUTATIONS = OPTION_IDS.flatMap((a) =>
  OPTION_IDS.flatMap((b) => OPTION_IDS.flatMap((c) => OPTION_IDS.map((d) => [a, b, c, d]))),
).filter((order) => new Set(order).size === 4);

describe('toPercentage', () => {
  it('應該讓沒有偏離的人在 50，兩側對稱且不超出 0–100', () => {
    expect(toPercentage(0, 4)).toBe(50);
    expect(toPercentage(6, 4) + toPercentage(-6, 4)).toBeCloseTo(100);
    expect(toPercentage(12, 4)).toBeCloseTo(95.26, 2);
    expect(toPercentage(1e6, 4)).toBeLessThanOrEqual(100);
  });
});

describe('和亂填比較的百分比', () => {
  it.each<[string, Picks]>([
    ['1234', { A: 1, B: 2, C: 3, D: 4 }],
    ['1223', { A: 1, B: 2, C: 2, D: 3 }],
    ['122_', { A: 1, B: 2, C: 2 }],
  ])('應該和逐一列出 %s 所有亂填結果算出的平均與標準差一致', (_, picks) => {
    for (const question of QUESTION_WEIGHTS) {
      for (const axis of AXES) {
        const scoreOf = (p: Picks) => scoreAxis([question], { [question.id]: p }, 'ranking', axis);
        const scores = PERMUTATIONS.map((order) =>
          scoreOf(Object.fromEntries(OPTION_IDS.flatMap((o, i) => (picks[o] ? [[order[i], picks[o]]] : [])))),
        );
        const mean = scores.reduce((a, b) => a + b, 0) / scores.length;
        const spread = Math.sqrt(scores.reduce((sum, n) => sum + (n - mean) ** 2, 0) / scores.length);
        const { percentage } = computeProfile([question], { [question.id]: picks }, 'ranking').axes[axis];
        if (percentage !== null) expect(percentage).toBeCloseTo(toPercentage(scoreOf(picks) - mean, spread), 6);
      }
    }
  });

  it.each(MODES)('應該讓 %s 模式每題都偏同一邊的人離開中央', (mode) => {
    for (const axis of AXES) {
      const at = (direction: 1 | -1) =>
        computeProfile(QUESTION_WEIGHTS, extremeAnswers(mode, axis, direction), mode).axes[axis].percentage;
      expect(at(-1)).toBeLessThan(15);
      expect(at(1)).toBeGreaterThan(85);
    }
  });

  it('應該讓四個選項都填一樣的人剛好在 50', () => {
    const answers = Object.fromEntries(QUESTION_WEIGHTS.map(({ id }) => [id, { A: 1, B: 1, C: 1, D: 1 } satisfies Picks]));
    for (const mode of ['ranking', 'multiple'] as const) {
      const { axes } = computeProfile(QUESTION_WEIGHTS, answers, mode);
      expect(AXES.map((axis) => axes[axis].percentage)).toEqual([50, 50, 50]);
    }
  });

  it('應該在題庫沒有該軸權重時回傳 null，且不影響其他軸', () => {
    const { axes } = computeProfile(QUESTIONS, { 1: { A: 1 }, 2: { A: 1 } }, 'single');
    expect(axes.z).toMatchObject({ percentage: null, balanced: false });
    expect(axes.x.percentage).toBeGreaterThan(50);
  });
});

describe('computeTrail', () => {
  it.each(MODES)('應該在 %s 模式從中心出發，每題一步，走到最後的位置', (mode) => {
    const answers = mode === 'ranking' ? DEMO_ANSWERS : extremeAnswers(mode, 'y', 1);
    const trail = computeTrail(QUESTION_WEIGHTS, answers, mode);
    const { axes } = computeProfile(QUESTION_WEIGHTS, answers, mode);
    expect(trail).toHaveLength(17);
    expect(trail[0]).toEqual({ x: 50, y: 50, z: 50 });
    expect(trail[16]).toEqual({ x: axes.x.percentage, y: axes.y.percentage, z: axes.z.percentage });
  });

  it('應該讓無法判定的軸整路都是 null', () => {
    const trail = computeTrail(QUESTIONS, { 1: { A: 1 }, 2: { A: 1 } }, 'single');
    expect(trail.map(({ z }) => z)).toEqual([null, null, null]);
  });
});

describe('nearestArchetype', () => {
  it.each(ARCHETYPE_CORNERS)('應該在偏向該角落時判定為 $id', ({ id, corner }) => {
    const toward = (sign: number) => (sign > 0 ? 60 : 40);
    expect(nearestArchetype({ x: toward(corner.x), y: toward(corner.y), z: toward(corner.z) })).toBe(id);
  });

  it('應該對應規格的八組座標', () => {
    const at = (x: number, y: number, z: number) => nearestArchetype({ x, y, z });
    expect(at(100, 100, 100)).toBe('architect');
    expect(at(0, 100, 100)).toBe('craftsman');
    expect(at(100, 100, 0)).toBe('tactician');
    expect(at(0, 100, 0)).toBe('synchronizer');
    expect(at(100, 0, 100)).toBe('inventor');
    expect(at(0, 0, 100)).toBe('free-spirit');
    expect(at(100, 0, 0)).toBe('catalyst');
    expect(at(0, 0, 0)).toBe('jammer');
  });

  it('應該在剛好 50% 時固定歸到正向，只回傳一個原型', () => {
    expect(nearestArchetype({ x: 50, y: 50, z: 50 })).toBe('architect');
    expect(nearestArchetype({ x: 20, y: 50, z: 20 })).toBe('synchronizer');
  });
});

describe('isBalanced', () => {
  it('應該包含 45 與 55，排除範圍外與無法判定', () => {
    expect([44.9, 45, 50, 55, 55.1, null].map(isBalanced)).toEqual([false, true, true, true, false, false]);
  });
});

describe('題庫與 Demo', () => {
  it('應該有編號連續的 16 題', () => {
    expect(QUESTION_WEIGHTS.map((q) => q.id)).toEqual(Array.from({ length: 16 }, (_, i) => i + 1));
  });

  it('應該讓每題在每一軸的正負抵銷，題庫不偏向任何一邊', () => {
    for (const { weights } of QUESTION_WEIGHTS) {
      for (const axis of AXES) expect(OPTION_IDS.reduce((sum, option) => sum + weights[option][axis], 0)).toBe(0);
    }
  });

  it('應該讓 Demo 的每一題都是完整且不重複的排序', () => {
    for (const { id } of QUESTION_WEIGHTS) {
      expect(Object.keys(DEMO_ANSWERS[id]).sort()).toEqual(OPTION_IDS);
      expect(Object.values(DEMO_ANSWERS[id]).sort()).toEqual(RANKS);
    }
  });

  it('應該由計分引擎算出 Demo 的座標與原型', () => {
    const { axes, archetype } = computeProfile(QUESTION_WEIGHTS, DEMO_ANSWERS, 'ranking');
    expect(axes.x).toMatchObject({ score: -10, balanced: false });
    expect(axes.y).toMatchObject({ score: 12, balanced: false });
    expect(axes.z).toMatchObject({ score: 8, balanced: false });
    expect(axes.x.percentage).toBeCloseTo(22.71, 3);
    expect(axes.y.percentage).toBeCloseTo(80.239, 3);
    expect(axes.z.percentage).toBeCloseTo(71.793, 3);
    expect(archetype).toBe('craftsman');
  });
});

describe('rankArchetypes', () => {
  it('應該回傳 8 個不重複的原型，由近到遠', () => {
    const ranked = rankArchetypes({ x: 10, y: 20, z: 70 });
    expect(new Set(ranked).size).toBe(8);
    expect(ranked[0]).toBe('free-spirit');
    expect(ranked[7]).toBe('tactician');
  });

  it('應該在三軸都是 50 時維持固定順序，且不改動原本的角落資料', () => {
    const order = ARCHETYPE_CORNERS.map(({ id }) => id);
    rankArchetypes({ x: 0, y: 0, z: 0 });
    expect(rankArchetypes({ x: 50, y: 50, z: 50 })).toEqual(order);
  });

  it('應該讓 Demo 也靠近團隊執行者與架構師', () => {
    expect(computeProfile(QUESTION_WEIGHTS, DEMO_ANSWERS, 'ranking').nearby).toEqual(['synchronizer', 'architect']);
  });
});

/** 每題挑出讓某一端分數最高或最低的作答：該端的權重當 1，其餘當 0。 */
function extremePoleAnswers(mode: Mode, axis: Axis, side: PoleSide, direction: 1 | -1): Answers {
  const sign = side === 'positive' ? 1 : -1;
  const hit = (weight: Weight): Weight => ({ x: 0, y: 0, z: 0, [axis]: weight[axis] === sign ? 1 : 0 });
  const questions = QUESTION_WEIGHTS.map(({ id, weights: { A, B, C, D } }) => ({
    id,
    weights: { A: hit(A), B: hit(B), C: hit(C), D: hit(D) },
  }));
  return extremeAnswers(mode, axis, direction, questions);
}

describe('scorePoles', () => {
  const find = (poles: Pole[], axis: Axis, side: PoleSide) =>
    poles.find((pole) => pole.axis === axis && pole.side === side)!.percentage;

  it('應該算出 Demo 的六個端點', () => {
    const poles = scorePoles(QUESTION_WEIGHTS, DEMO_ANSWERS, 'ranking');
    expect(poles).toHaveLength(6);
    expect(find(poles, 'x', 'positive')).toBeCloseTo(22.71, 3);
    expect(find(poles, 'y', 'positive')).toBeCloseTo(80.239, 3);
    expect(find(poles, 'z', 'positive')).toBeCloseTo(71.793, 3);
    expect(find(poles, 'x', 'negative')).toBeCloseTo(77.29, 3);
    expect(find(poles, 'y', 'negative')).toBeCloseTo(19.761, 3);
    expect(find(poles, 'z', 'negative')).toBeCloseTo(28.207, 3);
  });

  it.each(MODES)('應該讓每個端點在 %s 模式的極端作答分到兩側', (mode) => {
    for (const axis of AXES) {
      for (const side of ['positive', 'negative'] as const) {
        const at = (direction: 1 | -1) =>
          find(scorePoles(QUESTION_WEIGHTS, extremePoleAnswers(mode, axis, side, direction), mode), axis, side);
        expect(at(-1)).toBeLessThan(40);
        expect(at(1)).toBeGreaterThan(80);
      }
    }
  });
});

describe('topPoles', () => {
  const poles = (...values: (number | null)[]): Pole[] =>
    values.map((percentage, i) => ({ axis: AXES[i % 3], side: i < 3 ? 'positive' : 'negative', percentage }));
  const names = (input: Pole[]) => topPoles(input)?.map(({ axis, side }) => `${axis}${side === 'positive' ? '+' : '-'}`);

  it('應該讓 Demo 的前二是結構與體感', () => {
    expect(names(scorePoles(QUESTION_WEIGHTS, DEMO_ANSWERS, 'ranking'))).toEqual(['y+', 'x-']);
  });

  it('應該允許同一軸對立的兩端同時入選', () => {
    expect(names(poles(10, 80, 20, 30, 90, 40))).toEqual(['y-', 'y+']);
  });

  it('應該在平手時依 x+、y+、z+、x-、y-、z- 的順序', () => {
    expect(names(poles(50, 50, 50, 50, 50, 50))).toEqual(['x+', 'y+']);
    expect(names(poles(10, 10, 60, 60, 60, 60))).toEqual(['z+', 'x-']);
  });

  it('應該排除無法判定的端點，不到兩個時回傳 null', () => {
    expect(names(poles(null, 0, 10, null, 5, 20))).toEqual(['z-', 'z+']);
    expect(topPoles(poles(null, 40, null, null, null, null))).toBeNull();
  });

  it('應該在某一軸沒有權重時不寫那一軸', () => {
    const result = scorePoles(QUESTIONS, { 1: { A: 1 }, 2: { A: 1 } }, 'single');
    expect(result.filter(({ axis }) => axis === 'z').map(({ percentage }) => percentage)).toEqual([null, null]);
    expect(topPoles(result)?.some(({ axis }) => axis === 'z')).toBe(false);
  });
});

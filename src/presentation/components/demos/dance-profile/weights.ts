import type { QuestionWeights, Weight, WeightValue } from './types';

/**
 * 64 個選項的三軸權重。調整計分只需要改這個檔案；
 * 改完後 scoring.test.ts 的 Demo 預期座標也要跟著更新。
 *
 * x：-1 身體體感 ／ +1 認知邏輯
 * y：-1 發散探索 ／ +1 收斂結構
 * z：-1 群體互動 ／ +1 獨立自主
 *
 * 每題挑兩個維度，四個選項剛好是兩兩組合的四種，所以每題在每一軸的正負都抵銷，題庫本身不偏向任何角色。
 */
const w = (x: WeightValue, y: WeightValue, z: WeightValue): Weight => ({ x, y, z });

export const QUESTION_WEIGHTS: QuestionWeights[] = [
  { id: 1, weights: { A: w(-1, 1, 0), B: w(1, -1, 0), C: w(-1, -1, 0), D: w(1, 1, 0) } },
  { id: 2, weights: { A: w(1, 0, -1), B: w(-1, 0, 1), C: w(1, 0, 1), D: w(-1, 0, -1) } },
  { id: 3, weights: { A: w(0, 1, 1), B: w(0, -1, -1), C: w(0, 1, -1), D: w(0, -1, 1) } },
  { id: 4, weights: { A: w(1, 1, 0), B: w(-1, -1, 0), C: w(-1, 1, 0), D: w(1, -1, 0) } },
  { id: 5, weights: { A: w(-1, 0, -1), B: w(1, 0, 1), C: w(-1, 0, 1), D: w(1, 0, -1) } },
  { id: 6, weights: { A: w(0, -1, 1), B: w(0, 1, -1), C: w(0, -1, -1), D: w(0, 1, 1) } },
  { id: 7, weights: { A: w(1, -1, 0), B: w(-1, 1, 0), C: w(1, 1, 0), D: w(-1, -1, 0) } },
  { id: 8, weights: { A: w(1, 0, -1), B: w(-1, 0, -1), C: w(1, 0, 1), D: w(-1, 0, 1) } },
  { id: 9, weights: { A: w(0, -1, -1), B: w(0, 1, 1), C: w(0, -1, 1), D: w(0, 1, -1) } },
  { id: 10, weights: { A: w(-1, -1, 0), B: w(1, 1, 0), C: w(1, -1, 0), D: w(-1, 1, 0) } },
  { id: 11, weights: { A: w(1, 0, 1), B: w(-1, 0, -1), C: w(1, 0, -1), D: w(-1, 0, 1) } },
  { id: 12, weights: { A: w(0, 1, -1), B: w(0, -1, 1), C: w(0, 1, 1), D: w(0, -1, -1) } },
  { id: 13, weights: { A: w(1, 1, 0), B: w(-1, 1, 0), C: w(-1, -1, 0), D: w(1, -1, 0) } },
  { id: 14, weights: { A: w(-1, 0, 1), B: w(1, 0, -1), C: w(-1, 0, -1), D: w(1, 0, 1) } },
  { id: 15, weights: { A: w(0, 1, 1), B: w(0, 1, -1), C: w(0, -1, 1), D: w(0, -1, -1) } },
  { id: 16, weights: { A: w(0, -1, -1), B: w(0, -1, 1), C: w(0, 1, -1), D: w(0, 1, 1) } },
];

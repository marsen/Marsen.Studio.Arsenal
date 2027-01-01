import type { QuestionWeights, Weight, WeightValue } from './types';

/**
 * 80 個選項的三軸權重。調整計分只需要改這個檔案；
 * 改完後 scoring.test.ts 的 Demo 預期座標也要跟著更新。
 *
 * x：-1 身體體感 ／ +1 認知邏輯
 * y：-1 發散探索 ／ +1 收斂結構
 * z：-1 群體互動 ／ +1 獨立自主
 *
 * 依選項語意標註，語意沒有觸及的軸一律為 0，不為了讓正負數量對稱而硬配。
 */
const w = (x: WeightValue, y: WeightValue, z: WeightValue): Weight => ({ x, y, z });

export const QUESTION_WEIGHTS: QuestionWeights[] = [
  { id: 1, weights: { A: w(0, -1, 0), B: w(0, -1, -1), C: w(0, 1, 0), D: w(0, 1, 0) } },
  { id: 2, weights: { A: w(0, 0, -1), B: w(0, -1, 1), C: w(1, 1, 0), D: w(0, 1, 0) } },
  { id: 3, weights: { A: w(-1, -1, 0), B: w(-1, -1, 0), C: w(1, 0, 0), D: w(0, 1, 0) } },
  { id: 4, weights: { A: w(0, -1, -1), B: w(0, 0, 0), C: w(0, 1, 0), D: w(0, -1, 0) } },
  { id: 5, weights: { A: w(0, -1, -1), B: w(0, 1, 0), C: w(-1, -1, 0), D: w(0, 0, 1) } },
  { id: 6, weights: { A: w(-1, -1, 0), B: w(0, 1, 0), C: w(1, 1, 0), D: w(-1, 0, 1) } },
  { id: 7, weights: { A: w(0, -1, -1), B: w(0, 1, 0), C: w(0, -1, 1), D: w(1, 1, 0) } },
  { id: 8, weights: { A: w(1, 0, 0), B: w(-1, 0, 0), C: w(0, 1, 0), D: w(0, -1, -1) } },
  { id: 9, weights: { A: w(-1, 0, 0), B: w(1, 1, 1), C: w(0, -1, 1), D: w(0, 0, -1) } },
  { id: 10, weights: { A: w(0, -1, 0), B: w(1, 0, 0), C: w(1, 0, 0), D: w(-1, 0, 0) } },
  { id: 11, weights: { A: w(0, -1, 0), B: w(1, 0, 0), C: w(0, 0, -1), D: w(0, 1, 1) } },
  { id: 12, weights: { A: w(-1, 0, -1), B: w(1, 0, 0), C: w(0, -1, 0), D: w(0, 1, 0) } },
  // 13、14 問的是弱點：難以接受限制代表偏探索，難以在沒有方向時行動代表偏結構
  { id: 13, weights: { A: w(0, -1, 0), B: w(0, 1, 0), C: w(0, -1, 0), D: w(0, 1, 0) } },
  { id: 14, weights: { A: w(0, 1, 0), B: w(0, 0, 1), C: w(0, -1, 0), D: w(0, -1, 0) } },
  { id: 15, weights: { A: w(0, 1, 0), B: w(1, 0, 0), C: w(0, 0, -1), D: w(0, -1, 0) } },
  { id: 16, weights: { A: w(1, 0, 0), B: w(0, -1, 0), C: w(0, 0, 0), D: w(-1, 0, 0) } },
  { id: 17, weights: { A: w(1, 0, 0), B: w(1, 0, 0), C: w(-1, 0, 0), D: w(-1, 1, 0) } },
  { id: 18, weights: { A: w(0, 1, 0), B: w(1, 0, 0), C: w(0, -1, 0), D: w(0, 0, -1) } },
  { id: 19, weights: { A: w(0, -1, 1), B: w(0, 0, 0), C: w(1, 1, 0), D: w(0, 1, 0) } },
  { id: 20, weights: { A: w(-1, -1, 0), B: w(0, 0, -1), C: w(1, 0, 0), D: w(0, 1, 0) } },
];

/** 問的是「什麼對你有困難」的題目，作答提示要換說法，才不會被填成自己擅長的。 */
export const DIFFICULTY_QUESTION_IDS = [13, 14];

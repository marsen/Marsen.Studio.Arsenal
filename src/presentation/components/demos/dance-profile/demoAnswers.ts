import { RANKS, type Answers } from './types';

/** 每個字串是一題的順位順序，例如 CABD 代表 C 第一、A 第二、B 第三、D 第四。 */
const DEMO_RANKINGS = [
  'CABD', 'CBAD', 'BDAC', 'CDBA', 'CDBA', 'BCAD', 'BDCA', 'CBAD', 'ADCB', 'DACB',
  'DABC', 'DACB', 'ABCD', 'BACD', 'BACD', 'BCDA', 'DBCA', 'CBDA', 'DBCA', 'DABC',
];

export const DEMO_ANSWERS: Answers = Object.fromEntries(
  DEMO_RANKINGS.map((ranking, index) => [index + 1, Object.fromEntries(RANKS.map((rank) => [ranking[rank - 1], rank]))]),
);

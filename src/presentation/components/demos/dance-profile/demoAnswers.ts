import { RANKS, type Answers } from './types';

/** 每個字串是一題的順位順序，例如 CABD 代表 C 第一、A 第二、B 第三、D 第四。 */
const DEMO_RANKINGS = [
  'BDAC', 'DBCA', 'CADB', 'DBCA', 'ACBD', 'DACB', 'BCDA', 'DABC',
  'BDAC', 'ADCB', 'DBAC', 'CBDA', 'ABDC', 'BDCA', 'BDAC', 'BDCA',
];

export const DEMO_ANSWERS: Answers = Object.fromEntries(
  DEMO_RANKINGS.map((ranking, index) => [index + 1, Object.fromEntries(RANKS.map((rank) => [ranking[rank - 1], rank]))]),
);

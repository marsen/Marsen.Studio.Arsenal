export type Axis = 'x' | 'y' | 'z';
export type OptionId = 'A' | 'B' | 'C' | 'D';
export type Mode = 'ranking' | 'single' | 'multiple';
export type WeightValue = -1 | 0 | 1;
export type Weight = Record<Axis, WeightValue>;
export type QuestionWeights = { id: number; weights: Record<OptionId, Weight> };

export type Rank = 1 | 2 | 3 | 4;

/** 一題的作答：選項 → 順位，可以同順位；沒選的選項不出現。單選和複選選到的一律是 1。 */
export type Picks = Partial<Record<OptionId, Rank>>;

/** 題號 → 該題作答，至少選一個才算完成。 */
export type Answers = Record<number, Picks>;

export type ArchetypeId =
  | 'architect'
  | 'craftsman'
  | 'tactician'
  | 'synchronizer'
  | 'inventor'
  | 'free-spirit'
  | 'catalyst'
  | 'jammer';

export type ContentLocale = 'en' | 'zh';

export const AXES: Axis[] = ['x', 'y', 'z'];
export const OPTION_IDS: OptionId[] = ['A', 'B', 'C', 'D'];
export const RANKS: Rank[] = [1, 2, 3, 4];

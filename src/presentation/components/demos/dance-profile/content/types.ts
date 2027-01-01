import type { PoleSide } from '../scoring';
import type { ArchetypeId, Axis, OptionId } from '../types';

export type QuestionText = { prompt: string; options: Record<OptionId, string> };

export type ArchetypeText = {
  name: string;
  tagline: string;
  traits: string[];
  strengths: string[];
  blindSpots: string[];
  practice: string[];
};

export type PoleText = {
  /** 立方體上的短軸名。 */
  label: string;
  name: string;
  habit: string;
};

/** negative／positive 對應軸的 0% 與 100% 端。 */
export type AxisText = {
  title: string;
  negative: string;
  positive: string;
  /** 兩端各自的稱呼與習慣，用在立方體和混合風格。 */
  pole: Record<PoleSide, PoleText>;
  reading: { negative: string; balanced: string; positive: string };
  tip: { negative: string; balanced: string; positive: string };
  /** 偏好很明顯時，給另一側的小練習。 */
  stretch: { negative: string; positive: string };
};

export type DanceProfileContent = {
  /** 依題號 1–20 排列。 */
  questions: QuestionText[];
  archetypes: Record<ArchetypeId, ArchetypeText>;
  axes: Record<Axis, AxisText>;
};

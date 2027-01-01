import type { Percentages, ProfileResult } from './scoring';
import { AXES, type Axis } from './types';

export type Side = 'negative' | 'balanced' | 'positive';

export type PracticeAdvice = {
  axis: Axis;
  side: Side;
  /** 依實際百分比換算的練習配比，例如 60 分鐘裡 35 分鐘做結構練習。 */
  split: { positive: number; negative: number };
};

/** 每軸的總量、最小單位與兩側至少保留的量；偏好再強也保留一點另一側。 */
const SPLITS: Record<Axis, { total: number; step: number; floor: number }> = {
  x: { total: 10, step: 1, floor: 2 },
  y: { total: 60, step: 5, floor: 10 },
  z: { total: 5, step: 1, floor: 1 },
};

export function sideOf(percentage: number, balanced: boolean): Side {
  if (balanced) return 'balanced';
  return percentage > 50 ? 'positive' : 'negative';
}

function splitFor(axis: Axis, percentage: number): PracticeAdvice['split'] {
  const { total, step, floor } = SPLITS[axis];
  const rounded = Math.round((percentage / 100) * (total / step)) * step;
  const positive = Math.min(total - floor, Math.max(floor, rounded));
  return { positive, negative: total - positive };
}

/** 依偏好強弱排序的三軸建議；無法判定的軸不給建議。 */
export function buildAdvice(axes: ProfileResult['axes']): PracticeAdvice[] {
  return AXES.flatMap((axis) => {
    const { percentage, balanced } = axes[axis];
    if (percentage === null) return [];
    return [{ axis, side: sideOf(percentage, balanced), split: splitFor(axis, percentage), lean: Math.abs(percentage - 50) }];
  })
    .sort((a, b) => b.lean - a.lean)
    .map(({ axis, side, split }) => ({ axis, side, split }));
}

export function toPercentages(axes: ProfileResult['axes']): Percentages {
  return { x: axes.x.percentage, y: axes.y.percentage, z: axes.z.percentage };
}

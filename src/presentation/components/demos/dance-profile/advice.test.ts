import { describe, expect, it } from 'vitest';
import { buildAdvice } from './advice';
import { isBalanced, type AxisScore } from './scoring';

const axis = (percentage: number | null): AxisScore => ({
  score: 0,
  percentage,
  balanced: isBalanced(percentage),
});

describe('buildAdvice', () => {
  it('應該把偏好最明顯的維度排在最前面', () => {
    const advice = buildAdvice({ x: axis(40), y: axis(90), z: axis(50) });
    expect(advice.map((a) => [a.axis, a.side])).toEqual([
      ['y', 'positive'],
      ['x', 'negative'],
      ['z', 'balanced'],
    ]);
  });

  it('應該依百分比換算練習配比，並替另一側保留最低份量', () => {
    const [y, x, z] = buildAdvice({ x: axis(33.75), y: axis(100), z: axis(62.3) });
    expect(y.split).toEqual({ positive: 50, negative: 10 });
    expect(x.split).toEqual({ positive: 3, negative: 7 });
    expect(z.split).toEqual({ positive: 3, negative: 2 });
  });

  it('應該略過無法判定的維度', () => {
    expect(buildAdvice({ x: axis(null), y: axis(20), z: axis(80) }).map((a) => a.axis)).not.toContain('x');
  });
});

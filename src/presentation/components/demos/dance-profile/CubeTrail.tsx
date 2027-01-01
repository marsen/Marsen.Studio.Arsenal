import { useEffect, useState } from 'react';
import { project, toCube, type View } from './projection';
import type { Percentages } from './scoring';
import { prefersReducedMotion } from './useCubeRotation';

const STEP_MS = 90;

/** 從中心走到「你」的路線，打開時一步一步畫出來；越後面的題目顏色越深。 */
export default function CubeTrail({ trail, view }: { trail: Percentages[]; view: View }) {
  const last = trail.length - 1;
  const [step, setStep] = useState(() => (prefersReducedMotion() ? last : 0));

  useEffect(() => {
    if (step >= last) return;
    const timer = setTimeout(() => setStep(step + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [step, last]);

  const points = trail.slice(0, step + 1).map((percentages) => project(toCube(percentages), view));
  const opacity = (i: number) => 0.35 + (0.65 * i) / last;

  return (
    <g data-trail-step={step}>
      <polyline
        points={points.map(({ x, y }) => `${x},${y}`).join(' ')}
        fill="none"
        stroke="var(--background)"
        strokeWidth="3.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <g stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round">
        {points.slice(1).map(({ x, y }, i) => (
          <line key={i} x1={points[i].x} y1={points[i].y} x2={x} y2={y} strokeOpacity={opacity(i + 1)} />
        ))}
      </g>
      {points.map(({ x, y }, i) =>
        i === 0 ? (
          <circle key={i} cx={x} cy={y} r="3.5" fill="var(--background)" stroke="var(--accent)" strokeWidth="2" />
        ) : (
          <circle key={i} cx={x} cy={y} r="1.8" fill="var(--accent)" fillOpacity={opacity(i)} />
        ),
      )}
    </g>
  );
}

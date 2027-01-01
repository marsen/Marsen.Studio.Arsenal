'use client';

import { useState, type KeyboardEvent } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import Badge, { badgeColor } from './Badge';
import { CONTENT } from './content';
import CubeTrail from './CubeTrail';
import {
  avoidMarker,
  BADGE_SIZE,
  HOME_BADGE_SCALE,
  homeView,
  labelWidth,
  MAX_DEPTH,
  project,
  sideView,
  toCube,
  VIEW_SIZE,
  type Box,
  type Point3,
  type View,
} from './projection';
import { ARCHETYPE_CORNERS, type Percentages } from './scoring';
import { AXES, type ArchetypeId } from './types';
import { SECONDARY_BUTTON } from './ui';
import { useCubeRotation } from './useCubeRotation';

const TURN_DEGREES = 45;
const FONT_SIZE = 15;
const LABEL_HEIGHT = 18;
/** 「你」的估計寬度，用來判斷軸名有沒有碰到。 */
const YOU_WIDTH = { zh: 18, en: 30 };
const DOT_RADIUS = 8;
/** 圓點中心到「你」文字左緣的距離。 */
const YOU_GAP = 13;

const VIEW_BOX = `0 0 ${VIEW_SIZE} ${VIEW_SIZE}`;
const ORIGIN: Point3 = { x: 0, y: 0, z: 0 };

/** 每個軸向 9 條平行線，把立方體切成八塊：外框 12 條、面的中線 12 條、穿過中心 3 條。 */
const GRID_LINES = AXES.flatMap((axis) => {
  const [u, v] = AXES.filter((other) => other !== axis);
  return [-1, 0, 1].flatMap((a) =>
    [-1, 0, 1].map((b) => {
      const at = (value: number): Point3 => ({ ...ORIGIN, [axis]: value, [u]: a, [v]: b });
      return {
        from: at(-1),
        to: at(1),
        opacity: a !== 0 && b !== 0 ? 0.35 : 0.15,
        dashes: a === 0 && b === 0 ? '4 4' : undefined,
      };
    }),
  );
});

/** 六個軸名放在各面的中心。 */
const POLES = AXES.flatMap((axis) =>
  (['negative', 'positive'] as const).map((side) => ({
    axis,
    side,
    center: { ...ORIGIN, [axis]: side === 'positive' ? 1 : -1 } satisfies Point3,
  })),
);

/** 從中心延伸到指定角落的小方塊，共六個面。 */
function octantFaces(corner: Point3): Point3[][] {
  return AXES.flatMap((axis) => {
    const [u, v] = AXES.filter((other) => other !== axis);
    const outline = [
      [0, 0],
      [corner[u], 0],
      [corner[u], corner[v]],
      [0, corner[v]],
    ];
    return [0, corner[axis]].map((fixed) =>
      outline.map(([a, b]): Point3 => ({ ...ORIGIN, [axis]: fixed, [u]: a, [v]: b })),
    );
  });
}

function toPolygon(points: Point3[], view: View): string {
  return points
    .map((point) => project(point, view))
    .map(({ x, y }) => `${x},${y}`)
    .join(' ');
}

/** 按住 Enter 會一直觸發 click，只讓第一下算數，立方體才不會來回擺動。 */
function ignoreHeldEnter(event: KeyboardEvent) {
  if (event.repeat && event.key === 'Enter') event.preventDefault();
}

const toPercent = (value: number) => `${(value / VIEW_SIZE) * 100}%`;

type Props = {
  percentages: Percentages;
  /** 每答一題後的位置，從中心開始。 */
  trail: Percentages[];
  archetype: ArchetypeId;
  selected: ArchetypeId;
  onSelect: (id: ArchetypeId) => void;
  /** 點徽章後會更換內容的介紹區 id。 */
  detailsId: string;
};

export default function OctantCube({ percentages, trail, archetype, selected, onSelect, detailsId }: Props) {
  const t = useTranslations('danceProfile');
  const locale = useLocale() === 'zh' ? 'zh' : 'en';
  const { axes, archetypes } = CONTENT[locale];
  const { corner } = ARCHETYPE_CORNERS.find(({ id }) => id === archetype)!;
  const homeAngle = homeView(corner);
  const { view, containerRef, dragHandlers, turn, lookFrom } = useCubeRotation(homeAngle);

  const [showTrail, setShowTrail] = useState(false);

  const toggleTrail = () => {
    setShowTrail(!showTrail);
    lookFrom(showTrail ? homeAngle : sideView(corner));
  };

  const position = toCube(percentages);
  const you = project(position, view);
  const floor = project({ ...position, y: -1 }, view);
  const home = project(corner, view);
  const color = badgeColor(archetype);
  /** 圓點加上「你」整體佔的範圍。 */
  const marker: Box = {
    x: you.x + (YOU_GAP + YOU_WIDTH[locale] - DOT_RADIUS) / 2,
    y: you.y,
    width: DOT_RADIUS + YOU_GAP + YOU_WIDTH[locale],
    height: 20,
  };

  return (
    <div>
      <div
        ref={containerRef}
        role="group"
        aria-label={t('cubeAria', { name: archetypes[archetype].name })}
        className="relative isolate mx-auto aspect-square w-full max-w-lg cursor-grab touch-pan-y touch-pinch-zoom select-none active:cursor-grabbing"
        {...dragHandlers}
      >
        <svg aria-hidden viewBox={VIEW_BOX} className="absolute inset-0 size-full">
          <g stroke="currentColor" strokeWidth="1.5">
            {GRID_LINES.map(({ from, to, opacity, dashes }, i) => {
              const a = project(from, view);
              const b = project(to, view);
              return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} strokeOpacity={opacity} strokeDasharray={dashes} />;
            })}
          </g>
          <g fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.5" strokeLinejoin="round">
            {octantFaces(corner).map((face, i) => (
              <polygon key={i} points={toPolygon(face, view)} />
            ))}
          </g>
          {/* 看足跡時先收起輔助線，路線才看得清楚 */}
          <g stroke="var(--accent)" strokeLinecap="round" opacity={showTrail ? 0 : 1}>
            <line x1={you.x} y1={you.y} x2={floor.x} y2={floor.y} strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1={you.x} y1={you.y} x2={home.x} y2={home.y} strokeWidth="2" strokeDasharray="2 5" />
          </g>
          <circle cx={floor.x} cy={floor.y} r="3.5" fill="var(--accent)" opacity={showTrail ? 0 : 0.45} />
        </svg>

        {ARCHETYPE_CORNERS.map(({ id, corner: badgeCorner }) => {
          const { x, y, scale, depth } = project(badgeCorner, view);
          return (
            <button
              key={id}
              type="button"
              aria-label={archetypes[id].name}
              aria-pressed={selected === id}
              aria-controls={detailsId}
              onClick={() => onSelect(id)}
              className="absolute aspect-square -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full outline-offset-1 aria-pressed:outline-2 aria-pressed:outline-foreground/50 focus-visible:outline-3 focus-visible:outline-accent"
              style={{
                left: toPercent(x),
                top: toPercent(y),
                width: toPercent(BADGE_SIZE * scale * (id === archetype ? HOME_BADGE_SCALE : 1)),
                zIndex: Math.round((depth + 2) * 100),
              }}
            >
              {/* 不透明的底，遠處的徽章變淡時才不會透出後面的線 */}
              <span className="absolute inset-[7%] rounded-full bg-background" />
              <span className="absolute inset-0" style={{ opacity: 0.35 + (0.65 * (depth + MAX_DEPTH)) / (2 * MAX_DEPTH) }}>
                <Badge id={id} className="size-full" />
              </span>
            </button>
          );
        })}

        <svg
          aria-hidden
          viewBox={VIEW_BOX}
          className="pointer-events-none absolute inset-0 z-[400] size-full"
          fontSize={FONT_SIZE}
          dominantBaseline="central"
        >
          {showTrail && <CubeTrail trail={trail} view={view} />}
          <g stroke="var(--background)" strokeWidth="4" strokeLinejoin="round" paintOrder="stroke">
            {POLES.map(({ axis, side, center }) => {
              const { x, y, depth } = project(center, view);
              const text = axes[axis].pole[side].label;
              const label = avoidMarker({ x, y, width: labelWidth(text), height: LABEL_HEIGHT }, marker);
              return (
                <text
                  key={`${axis}-${side}`}
                  x={label.x}
                  y={label.y}
                  textAnchor="middle"
                  fontWeight="500"
                  fill="var(--foreground)"
                  opacity={0.8 + 0.2 * depth}
                >
                  {text}
                </text>
              );
            })}
            <text x={you.x + YOU_GAP} y={you.y} fontWeight="700" fill="var(--accent)">
              {t('you')}
            </text>
          </g>
          <circle cx={you.x} cy={you.y} r={DOT_RADIUS} fill="var(--accent)" stroke="#fff" strokeWidth="3" />
        </svg>
      </div>

      <div
        onKeyDown={ignoreHeldEnter}
        className="mt-4 flex flex-wrap justify-center gap-2 sm:gap-3 [&>button]:px-3 [&>button]:whitespace-nowrap sm:[&>button]:px-6"
      >
        <button type="button" className={SECONDARY_BUTTON} onClick={() => turn(-TURN_DEGREES)}>
          {t('turnLeft')}
        </button>
        <button type="button" className={SECONDARY_BUTTON} onClick={() => lookFrom(homeAngle)}>
          {t('goHome')}
        </button>
        <button type="button" className={SECONDARY_BUTTON} onClick={() => turn(TURN_DEGREES)}>
          {t('turnRight')}
        </button>
      </div>
      <div className="mt-3 text-center">
        <button
          type="button"
          aria-expanded={showTrail}
          onClick={toggleTrail}
          className="min-h-11 font-medium text-accent underline underline-offset-4 hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-accent"
        >
          {t(showTrail ? 'hideTrail' : 'showTrail')}
        </button>
        {showTrail && <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground">{t('trailNote')}</p>}
      </div>
    </div>
  );
}

import { describe, expect, it } from 'vitest';
import { CONTENT } from './content';
import {
  avoidMarker,
  BADGE_SIZE,
  HOME_BADGE_SCALE,
  homeView,
  interpolateView,
  labelWidth,
  overlaps,
  PITCH_LIMIT,
  project,
  sideView,
  rotateByDrag,
  toCube,
  VIEW_SIZE,
  type Box,
  type Point3,
  type View,
} from './projection';
import { ARCHETYPE_CORNERS } from './scoring';
import { AXES } from './types';

const FACE_CENTERS: Point3[] = [
  { x: 1, y: 0, z: 0 },
  { x: -1, y: 0, z: 0 },
  { x: 0, y: 1, z: 0 },
  { x: 0, y: -1, z: 0 },
  { x: 0, y: 0, z: 1 },
  { x: 0, y: 0, z: -1 },
];
const LABEL_WIDTHS = { 中文: 34, 英文: 76 };
const LABEL_HEIGHT = 18;

describe('project', () => {
  const FRONT: View = { yaw: 0, pitch: 0 };

  it('應該在未旋轉時 x 向右、y 向上、z 朝前', () => {
    expect(project({ x: 0, y: 0, z: 0 }, FRONT)).toEqual({ x: 200, y: 200, scale: 1, depth: 0 });
    expect(project({ x: 1, y: 1, z: 0 }, FRONT)).toMatchObject({ x: 284, y: 116 });
    expect(project({ x: 0, y: 0, z: 1 }, FRONT)).toMatchObject({ x: 200, y: 200, depth: 1, scale: 1.2 });
  });

  it('應該在水平轉一圈後回到原位', () => {
    const point = { x: 1, y: -1, z: 1 };
    const before = project(point, { yaw: 35, pitch: 20 });
    const after = project(point, { yaw: 395, pitch: 20 });
    expect(after.x).toBeCloseTo(before.x);
    expect(after.y).toBeCloseTo(before.y);
    expect(after.depth).toBeCloseTo(before.depth);
  });

  it('應該讓近的比遠的大', () => {
    const view = { yaw: 30, pitch: 26 };
    const corners = ARCHETYPE_CORNERS.map(({ corner }) => project(corner, view)).sort((a, b) => a.depth - b.depth);
    corners.slice(1).forEach((corner, i) => expect(corner.scale).toBeGreaterThan(corners[i].scale));
  });
});

describe('toCube', () => {
  it('應該把百分比換成 −1 到 1，無法判定的軸放在中央', () => {
    expect(toCube({ x: 0, y: 75, z: 100 })).toEqual({ x: -1, y: 0.5, z: 1 });
    expect(toCube({ x: null, y: null, z: null })).toEqual({ x: 0, y: 0, z: 0 });
  });
});

describe('homeView', () => {
  it.each(ARCHETYPE_CORNERS)('應該把 $id 轉到前方，而且徽章不重疊', ({ id, corner }) => {
    const view = homeView(corner);
    expect(project(corner, view).depth).toBeGreaterThan(0);

    const badges = ARCHETYPE_CORNERS.map((other) => {
      const { x, y, scale } = project(other.corner, view);
      return { x, y, radius: (BADGE_SIZE * scale * (other.id === id ? HOME_BADGE_SCALE : 1)) / 2 };
    });
    badges.forEach((a, i) =>
      badges.slice(i + 1).forEach((b) => expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThan(a.radius + b.radius)),
    );
  });
});

describe('rotateByDrag', () => {
  it('應該讓正面跟著拖曳方向移動', () => {
    const view = rotateByDrag({ yaw: 0, pitch: 0 }, 20, 20);
    expect(view).toEqual({ yaw: 10, pitch: 10 });
    const front = project({ x: 0, y: 0, z: 1 }, view);
    expect(front.x).toBeGreaterThan(200);
    expect(front.y).toBeGreaterThan(200);
  });

  it('應該限制俯仰角度，水平方向不限制', () => {
    expect(rotateByDrag({ yaw: 0, pitch: 0 }, 2000, 2000)).toEqual({ yaw: 1000, pitch: PITCH_LIMIT });
    expect(rotateByDrag({ yaw: 0, pitch: 0 }, 0, -2000).pitch).toBe(-PITCH_LIMIT);
  });
});

describe('interpolateView', () => {
  it('應該從起點走到終點', () => {
    const from = { yaw: 0, pitch: 0 };
    const to = { yaw: 90, pitch: 20 };
    expect(interpolateView(from, to, 0)).toEqual(from);
    expect(interpolateView(from, to, 0.5)).toEqual({ yaw: 45, pitch: 10 });
    expect(interpolateView(from, to, 1)).toEqual(to);
  });

  it('應該走較短的方向，轉了很多圈也一樣', () => {
    expect(interpolateView({ yaw: 350, pitch: 0 }, { yaw: 10, pitch: 0 }, 0.5).yaw).toBe(360);
    expect(interpolateView({ yaw: -170, pitch: 0 }, { yaw: 170, pitch: 0 }, 1).yaw).toBe(-190);
    expect(interpolateView({ yaw: 730, pitch: 0 }, { yaw: 0, pitch: 0 }, 1).yaw).toBe(720);
  });
});

describe('軸名位置', () => {
  it.each(Object.entries(LABEL_WIDTHS))('應該在任何角度都不超出畫布（%s）', (_, width) => {
    for (let yaw = 0; yaw < 360; yaw += 5) {
      for (let pitch = -PITCH_LIMIT; pitch <= PITCH_LIMIT; pitch += 10) {
        for (const center of FACE_CENTERS) {
          const { x, y } = project(center, { yaw, pitch });
          expect(x - width / 2).toBeGreaterThan(0);
          expect(x + width / 2).toBeLessThan(VIEW_SIZE);
          expect(y - LABEL_HEIGHT / 2 - 20).toBeGreaterThan(0);
          expect(y + LABEL_HEIGHT / 2 + 20).toBeLessThan(VIEW_SIZE);
        }
      }
    }
  });

  it.each(ARCHETYPE_CORNERS)('應該在 $id 的回家角度兩兩不重疊', ({ corner }) => {
    const labels = FACE_CENTERS.map((center) => {
      const { x, y } = project(center, homeView(corner));
      return { x, y, width: LABEL_WIDTHS.英文, height: LABEL_HEIGHT };
    });
    labels.forEach((a, i) => labels.slice(i + 1).forEach((b) => expect(overlaps(a, b)).toBe(false)));
  });

  it.each(ARCHETYPE_CORNERS)('應該在 $id 的回家角度不壓到徽章的臉', ({ id, corner }) => {
    const view = homeView(corner);
    const badges = ARCHETYPE_CORNERS.map((other) => {
      const { x, y, scale } = project(other.corner, view);
      return { x, y, radius: (BADGE_SIZE * scale * (other.id === id ? HOME_BADGE_SCALE : 1)) / 2 };
    });
    for (const { axes } of Object.values(CONTENT)) {
      for (const axis of AXES) {
        for (const side of ['negative', 'positive'] as const) {
          const { x, y } = project({ x: 0, y: 0, z: 0, [axis]: side === 'positive' ? 1 : -1 }, view);
          const width = labelWidth(axes[axis].pole[side].label);
          for (const badge of badges) {
            // 徽章圓心到文字框的最短距離
            const gapX = Math.max(0, Math.abs(badge.x - x) - width / 2);
            const gapY = Math.max(0, Math.abs(badge.y - y) - LABEL_HEIGHT / 2);
            expect(badge.radius - Math.hypot(gapX, gapY)).toBeLessThanOrEqual(6);
          }
        }
      }
    }
  });
});

describe('labelWidth', () => {
  it('應該依中英文字數估算', () => {
    expect(labelWidth('體感')).toBe(34);
    expect(labelWidth('Structure')).toBe(76);
    expect(labelWidth('Body')).toBe(36);
  });
});

describe('avoidMarker', () => {
  const marker: Box = { x: 200, y: 200, width: 40, height: 20 };
  const label = (x: number, y: number): Box => ({ x, y, width: 34, height: LABEL_HEIGHT });

  it.each([
    { y: 195, moved: 181 },
    { y: 205, moved: 219 },
    { y: 200, moved: 219 },
    { y: 183, moved: 181 },
  ])('應該在重疊時移到較遠的一側，剛好不碰（$y → $moved）', ({ y, moved }) => {
    const result = avoidMarker(label(205, y), marker);
    expect(result.y).toBe(moved);
    expect(overlaps(result, marker)).toBe(false);
  });

  it('應該在沒有重疊時維持原位', () => {
    const far = label(200, 240);
    expect(avoidMarker(far, marker)).toBe(far);
  });
});

describe('sideView', () => {
  it.each(ARCHETYPE_CORNERS)('應該讓中心到 $id 的路線橫向攤開', ({ corner }) => {
    const width = (view: View) => Math.abs(project(corner, view).x - project({ x: 0, y: 0, z: 0 }, view).x);
    expect(width(sideView(corner))).toBeGreaterThan(1.5 * width(homeView(corner)));
  });
});

import type { Percentages } from './scoring';
import type { Weight } from './types';

/** 立方體座標，每軸 −1 到 1。x 向右、y 向上、z 朝向觀看者。 */
export type Point3 = { x: number; y: number; z: number };
/** 旋轉角度（度）。yaw 是水平轉動，pitch 是由上往下看的俯角。 */
export type View = { yaw: number; pitch: number };
/** scale 是透視縮放，depth 越大離觀看者越近。 */
export type Projected = { x: number; y: number; scale: number; depth: number };
/** x、y 是中心點。 */
export type Box = { x: number; y: number; width: number; height: number };

export const VIEW_SIZE = 400;
export const PITCH_LIMIT = 60;
export const BADGE_SIZE = 50;
/** 自己的徽章放大的倍率。 */
export const HOME_BADGE_SCALE = 1.2;
/** 立方體中心到角落的距離，也是 depth 的最大值。 */
export const MAX_DEPTH = Math.sqrt(3);

const HALF_EDGE = 84;
const CAMERA_DISTANCE = 6;
const DEGREES_PER_PIXEL = 0.5;
/** 稍微偏離正對角落的方向，八個角落才不會重疊，最遠的軸名也不會壓在前方徽章的臉上。 */
const HOME_YAW_OFFSET = 30;
const HOME_PITCH = 28;
const TRAIL_YAW_OFFSET = 60;

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;
const toDegrees = (radians: number) => (radians * 180) / Math.PI;

/** 無法判定的軸放在中央。 */
export function toCube({ x, y, z }: Percentages): Point3 {
  const scale = (percentage: number | null) => ((percentage ?? 50) - 50) / 50;
  return { x: scale(x), y: scale(y), z: scale(z) };
}

export function project({ x, y, z }: Point3, { yaw, pitch }: View): Projected {
  const [cosYaw, sinYaw] = [Math.cos(toRadians(yaw)), Math.sin(toRadians(yaw))];
  const [cosPitch, sinPitch] = [Math.cos(toRadians(pitch)), Math.sin(toRadians(pitch))];
  const x1 = x * cosYaw + z * sinYaw;
  const z1 = -x * sinYaw + z * cosYaw;
  const y2 = y * cosPitch - z1 * sinPitch;
  const depth = y * sinPitch + z1 * cosPitch;
  const scale = CAMERA_DISTANCE / (CAMERA_DISTANCE - depth);
  return {
    x: VIEW_SIZE / 2 + HALF_EDGE * scale * x1,
    y: VIEW_SIZE / 2 - HALF_EDGE * scale * y2,
    scale,
    depth,
  };
}

/** 把指定角落轉到前方的角度。 */
export function homeView(corner: Weight): View {
  return { yaw: toDegrees(Math.atan2(-corner.x, corner.z)) + HOME_YAW_OFFSET, pitch: HOME_PITCH };
}

/** 從側面看中心到角落的路線；正對角落時路線會朝鏡頭過來，擠成一團。不轉到正側面，中間才不會被前方的徽章擋住。 */
export function sideView(corner: Weight): View {
  return { yaw: homeView(corner).yaw - HOME_YAW_OFFSET + TRAIL_YAW_OFFSET, pitch: HOME_PITCH };
}

export function rotateByDrag({ yaw, pitch }: View, dx: number, dy: number): View {
  return {
    yaw: yaw + dx * DEGREES_PER_PIXEL,
    pitch: Math.min(PITCH_LIMIT, Math.max(-PITCH_LIMIT, pitch + dy * DEGREES_PER_PIXEL)),
  };
}

/** t 為 0–1；yaw 走較短的方向。 */
export function interpolateView(from: View, to: View, t: number): View {
  const turn = to.yaw - from.yaw;
  const shortest = turn - 360 * Math.round(turn / 360);
  return { yaw: from.yaw + shortest * t, pitch: from.pitch + (to.pitch - from.pitch) * t };
}

export function overlaps(a: Box, b: Box): boolean {
  return Math.abs(a.x - b.x) < (a.width + b.width) / 2 && Math.abs(a.y - b.y) < (a.height + b.height) / 2;
}

/** 軸名的估計寬度：英文字母 8、中文字 15，再加左右描邊。 */
export function labelWidth(text: string): number {
  return [...text].reduce((width, char) => width + (/[a-z]/i.test(char) ? 8 : 15), 4);
}

/** 軸名碰到「你」時往上或往下移到剛好不碰，選離標記較遠的一側。 */
export function avoidMarker(label: Box, marker: Box): Box {
  if (!overlaps(label, marker)) return label;
  const shift = (label.height + marker.height) / 2 - Math.abs(label.y - marker.y);
  return { ...label, y: label.y + (label.y < marker.y ? -shift : shift) };
}

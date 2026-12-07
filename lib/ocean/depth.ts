/**
 * 수심 → 화면 y좌표 변환. 이 변환은 이 파일에서만 한다 (CLAUDE.md 6장).
 *
 * 세 구간이 화면 높이를 똑같이 1/3씩 차지하고, 구간 안에서는 선형이다.
 * 전체를 선형으로 두면 표층(0~200m)이 화면의 몇 %로 눌리기 때문이다.
 */

export type DepthZone = "surface" | "middle" | "deep";

/** 화면에 그리는 가장 깊은 수심(m). 이보다 깊은 값은 바닥에 붙인다. */
export const MAX_DEPTH_M = 6000;

export const DEPTH_ZONES: ReadonlyArray<{
  zone: DepthZone;
  label: string;
  topM: number;
  bottomM: number;
}> = [
  { zone: "surface", label: "표층", topM: 0, bottomM: 200 },
  { zone: "middle", label: "중층", topM: 200, bottomM: 1000 },
  { zone: "deep", label: "심해", topM: 1000, bottomM: MAX_DEPTH_M },
];

/** 경계값은 깊은 쪽 구간에 속한다 (200m → 중층, 1,000m → 심해). */
export function zoneOfDepth(depthM: number): DepthZone {
  if (depthM < 200) return "surface";
  if (depthM < 1000) return "middle";
  return "deep";
}

export function depthToY(depthM: number, worldHeight: number): number {
  const depth = Math.min(Math.max(depthM, 0), MAX_DEPTH_M);
  const found = DEPTH_ZONES.findIndex((z) => depth <= z.bottomM);
  const index = found === -1 ? DEPTH_ZONES.length - 1 : found;
  const { topM, bottomM } = DEPTH_ZONES[index];
  const ratio = (depth - topM) / (bottomM - topM);
  return ((index + ratio) / DEPTH_ZONES.length) * worldHeight;
}

/** 종의 서식 수심 범위 안에서만 y좌표를 무작위 배정한다. */
export function randomYInDepthRange(
  depthMinM: number,
  depthMaxM: number,
  worldHeight: number,
  random: () => number = Math.random,
): number {
  if (depthMinM > depthMaxM) {
    throw new RangeError(`depth_min_m(${depthMinM}) > depth_max_m(${depthMaxM})`);
  }
  const top = depthToY(depthMinM, worldHeight);
  const bottom = depthToY(depthMaxM, worldHeight);
  return top + (bottom - top) * random();
}

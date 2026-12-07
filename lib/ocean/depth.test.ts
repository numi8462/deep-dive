import { describe, expect, it } from "vitest";
import { MAX_DEPTH_M, depthToY, randomYInDepthRange, zoneOfDepth } from "./depth";

describe("zoneOfDepth", () => {
  it("경계값은 깊은 쪽 구간에 속한다", () => {
    expect(zoneOfDepth(0)).toBe("surface");
    expect(zoneOfDepth(199)).toBe("surface");
    expect(zoneOfDepth(200)).toBe("middle");
    expect(zoneOfDepth(1000)).toBe("deep");
  });
});

describe("depthToY", () => {
  it("구간 경계가 화면 1/3 지점에 온다", () => {
    expect(depthToY(0, 3000)).toBe(0);
    expect(depthToY(200, 3000)).toBe(1000);
    expect(depthToY(1000, 3000)).toBe(2000);
    expect(depthToY(MAX_DEPTH_M, 3000)).toBe(3000);
  });

  it("범위를 벗어난 수심은 잘라낸다", () => {
    expect(depthToY(-10, 3000)).toBe(0);
    expect(depthToY(11000, 3000)).toBe(3000);
  });

  it("수심이 깊을수록 아래에 있다", () => {
    const ys = [0, 50, 200, 600, 1000, 3000, 6000].map((d) => depthToY(d, 900));
    expect(ys).toEqual([...ys].sort((a, b) => a - b));
  });
});

describe("randomYInDepthRange", () => {
  it("항상 서식 수심 범위 안에 있다", () => {
    expect(randomYInDepthRange(200, 1000, 3000, () => 0)).toBe(1000);
    expect(randomYInDepthRange(200, 1000, 3000, () => 0.5)).toBe(1500);
    expect(randomYInDepthRange(200, 1000, 3000, () => 1)).toBe(2000);
  });

  it("최소·최대가 뒤집힌 데이터는 오류로 처리한다", () => {
    expect(() => randomYInDepthRange(500, 100, 3000)).toThrow(RangeError);
  });
});

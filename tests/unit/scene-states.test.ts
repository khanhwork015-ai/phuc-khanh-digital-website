import { describe, expect, it } from "vitest";
import { BLOCKS, GLOBAL_COUNT, GLOBAL_KEYS, PARAM_COUNT, SCENE_IDS, SCENES, blendAt, scrollProgress, smoothstep, writeScene } from "@/features/web-design/scene/states";
import { vi } from "@/messages/vi";
import { en } from "@/messages/en";

const buf = () => new Float32Array(PARAM_COUNT);
const gi = (k: (typeof GLOBAL_KEYS)[number]) => GLOBAL_KEYS.indexOf(k);

describe("kịch bản 3D theo cuộn", () => {
  it("mỗi section của trang có đúng một scene", () => {
    expect(Object.keys(SCENES).sort()).toEqual([...SCENE_IDS].sort());
    expect(PARAM_COUNT).toBe(GLOBAL_COUNT + BLOCKS.length * 9);
  });

  it("mọi scene cho ra số hữu hạn ở cả desktop và điện thoại", () => {
    for (const id of SCENE_IDS) {
      for (const mobile of [false, true]) {
        const out = writeScene(buf(), id, mobile);
        expect(Array.from(out).every(Number.isFinite), `${id} mobile=${mobile}`).toBe(true);
      }
    }
  });

  it("trên điện thoại 3D nằm giữa và mờ để chữ dễ đọc", () => {
    for (const id of SCENE_IDS) {
      const out = writeScene(buf(), id, true);
      expect(out[gi("gx")]).toBe(0);
      expect(out[gi("dim")]).toBeLessThanOrEqual(0.801);
    }
  });

  it("cảnh liên hệ dồn mọi khối về nút liên hệ", () => {
    const out = writeScene(buf(), "contact", false);
    BLOCKS.forEach((b, i) => {
      const sx = out[GLOBAL_COUNT + i * 9 + 6]!;
      if (b.kind === "cta") expect(sx).toBeGreaterThan(1);
      else expect(sx).toBeLessThan(0.5);
    });
  });
});

describe("scrollProgress", () => {
  const heights = [800, 600, 600];
  it("ở đầu trang là 0", () => expect(scrollProgress([0, 800, 1400], heights, 400)).toBeCloseTo(0.5));
  it("tính phần lẻ trong section đang ở giữa màn hình", () => expect(scrollProgress([-800, 0, 600], heights, 300)).toBeCloseTo(1.5));
  it("trước section đầu tiên vẫn là 0", () => expect(scrollProgress([500, 1300, 1900], heights, 400)).toBe(0));
  it("cuối trang không vượt quá section cuối + 1", () => expect(scrollProgress([-5000, -4000, -3000], heights, 400)).toBe(3));
  it("không có section thì 0", () => expect(scrollProgress([], [], 400)).toBe(0));
});

describe("blendAt", () => {
  it("giữ nguyên scene ở nửa đầu section", () => {
    const out = buf();
    const r = blendAt(1.3, SCENE_IDS, false, buf(), buf(), out);
    expect(r.t).toBe(0);
    expect(Array.from(out)).toEqual(Array.from(writeScene(buf(), "problem", false)));
  });
  it("chuyển hẳn sang scene kế ở cuối section", () => {
    const out = buf();
    blendAt(1.9999, SCENE_IDS, false, buf(), buf(), out);
    const next = writeScene(buf(), "audit", false);
    out.forEach((v, k) => expect(v).toBeCloseTo(next[k]!, 2));
  });
  it("smoothstep bị chặn 0..1", () => {
    expect(smoothstep(0, 1, -1)).toBe(0);
    expect(smoothstep(0, 1, 2)).toBe(1);
    expect(smoothstep(0, 1, 0.5)).toBeCloseTo(0.5);
  });
});

describe("i18n chương", () => {
  it("VI và EN có đủ nhãn cho mọi scene, không để trống", () => {
    for (const d of [vi, en]) for (const id of SCENE_IDS) expect(d.scenes.chapters[id].trim().length).toBeGreaterThan(0);
    expect(vi.scenes.hint).not.toBe(en.scenes.hint);
  });
});

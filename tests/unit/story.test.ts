import { describe, expect, it } from "vitest";
import { G, GI, PARAMS, PARTS, PI_, STRIDE, direct, writeScene } from "@/features/web-design/story/director";
import { threadPath } from "@/features/web-design/story/thread";
import { CHAPTERS, PIN_VH, STEPS, chapterProgress, computeTimeline, stepOf } from "@/features/web-design/story/timeline";
import { vi } from "@/messages/vi";
import { en } from "@/messages/en";

const buf = () => new Float32Array(PARAMS);

describe("dòng thời gian", () => {
  it("chương ghim: tiến độ chạy trên đoạn được ghim", () => {
    expect(chapterProgress({ top: 0, height: 3000 }, 1000, true)).toBe(0);
    expect(chapterProgress({ top: -1000, height: 3000 }, 1000, true)).toBeCloseTo(0.5);
    expect(chapterProgress({ top: -5000, height: 3000 }, 1000, true)).toBe(1);
  });
  it("chương thường: từ lúc vào màn hình tới lúc đáy chạm đáy màn hình", () => {
    expect(chapterProgress({ top: 1000, height: 800 }, 1000, false)).toBe(0);
    expect(chapterProgress({ top: 200, height: 800 }, 1000, false)).toBe(1);
  });
  it("chương hiện tại và chuyển cảnh sang chương kế", () => {
    const vh = 1000;
    const rects = [{ top: -2000, height: 3000 }, { top: 1000, height: 3000 }];
    const a = computeTimeline(rects, [true, true], vh);
    expect(a.i).toBe(0); expect(a.p).toBe(1); expect(a.lt).toBe(0);
    const b = computeTimeline([{ top: -2300, height: 3000 }, { top: 675, height: 3000 }], [true, true], vh);
    expect(b.i).toBe(0); expect(b.lt).toBeCloseTo(0.5);
    const c = computeTimeline([{ top: -2700, height: 3000 }, { top: 300, height: 3000 }], [true, true], vh);
    expect(c.i).toBe(1); expect(c.p).toBe(0);
  });
  it("nhịp luôn nằm trong số nhịp của chương", () => {
    for (const id of CHAPTERS) for (const p of [0, 0.33, 0.5, 0.999, 1]) {
      const s = stepOf(p, STEPS[id]);
      expect(s).toBeGreaterThanOrEqual(0);
      expect(s).toBeLessThan(STEPS[id]);
    }
    expect(stepOf(0.34, 3)).toBe(1);
    expect(stepOf(1, 5)).toBe(4);
  });
});

describe("đạo diễn 3D", () => {
  const { marks } = threadPath();
  const u = marks.map(([a, b], i) => [i / 9 + a * 0, (i + 0.9) / 9 + b * 0] as [number, number]);

  it("mọi chương, mọi nhịp cho ra số hữu hạn", () => {
    for (const id of CHAPTERS) for (const p of [0, 0.2, 0.5, 0.8, 1]) for (const audit of [null, "none", "outdated", "campaign"]) {
      const out = writeScene(buf(), id, p, audit, 0.5, p);
      expect(Array.from(out).every(Number.isFinite), `${id} ${p} ${audit}`).toBe(true);
    }
  });

  it("mỗi ý trong chương Vấn đề làm hỏng một phần khác của logo", () => {
    const hl = [0.1, 0.5, 0.9].map((p) => writeScene(buf(), "problem", p, null, 0)[GI.hl]);
    expect(new Set(hl).size).toBe(3);
    const c = G.length + PI_.clapper! * STRIDE;
    const first = writeScene(buf(), "problem", 0.1, null, 0);
    const last = writeScene(buf(), "problem", 0.9, null, 0);
    expect(first[c + 1]).toBe(0);
    expect(last[c + 1]).toBeLessThan(-1); // quả chuông rơi: không còn cách liên hệ
    expect(last[c + 8]).toBeLessThan(0.5);
  });

  it("bàn giao lắp dần: nhịp đầu chỉ có thân chuông, nhịp cuối đủ logo", () => {
    const fills = (p: number) => PARTS.map((_, i) => writeScene(buf(), "deliverables", p, null, 0)[G.length + i * STRIDE + 8]!);
    const a = fills(0.05), z = fills(0.99);
    expect(a[PI_.bell!]).toBe(1);
    expect(a[PI_.P!]).toBe(0);
    expect(z.every((f) => f === 1)).toBe(true);
  });

  it("lựa chọn tự kiểm tra đổi trạng thái trang web", () => {
    const a = writeScene(buf(), "audit", 0.5, "none", 0);
    const b = writeScene(buf(), "audit", 0.5, "campaign", 0);
    expect(Array.from(a)).not.toEqual(Array.from(b));
  });

  it("sợi chỉ chỉ vẽ tiến lên theo cuộn", () => {
    let prev = -1;
    for (let i = 0; i < CHAPTERS.length; i++) for (const [p, lt] of [[0, 0], [0.5, 0], [1, 0], [1, 0.5]] as const) {
      const out = direct({ i, p, lt }, null, 0, u, buf(), buf(), buf());
      expect(out[GI.draw]).toBeGreaterThanOrEqual(prev - 1e-6);
      prev = out[GI.draw]!;
    }
  });

  it("chuyển cảnh liền mạch: cuối chương i khớp đầu chương i+1", () => {
    for (let i = 0; i < CHAPTERS.length - 1; i++) {
      const end = direct({ i, p: 1, lt: 1 }, null, 0, u, buf(), buf(), buf());
      const start = direct({ i: i + 1, p: 0, lt: 0 }, null, 0, u, buf(), buf(), buf());
      for (const k of ["camX", "siteX", "lookY"] as const) expect(end[GI[k]]).toBeCloseTo(start[GI[k]]!, 4);
    }
  });

  it("cảnh liên hệ: chuông rung, quả chuông hoá thành form theo cuộn", () => {
    const out = writeScene(buf(), "contact", 0.5, null, 1, 0.3);
    expect(out[GI.swing]).toBe(1);
    expect(out[GI.morph]).toBeCloseTo(0.3);
    expect(out[GI.glow]).toBeGreaterThan(1);
    const full = writeScene(buf(), "contact", 0.5, null, 1, 4);
    expect(full[GI.morph]).toBe(1);
  });

  it("sợi chỉ có điểm vào/ra cho từng chương, tăng dần", () => {
    const { pts, marks: m } = threadPath();
    expect(m).toHaveLength(CHAPTERS.length);
    m.forEach(([a, b], i) => { expect(b).toBeGreaterThan(a); if (i) expect(a).toBeGreaterThanOrEqual(m[i - 1]![1]); });
    expect(m[m.length - 1]![1]).toBe(pts.length - 1);
  });
});

describe("i18n", () => {
  it("VI và EN có đủ nhãn chương và câu nối, không để trống", () => {
    for (const d of [vi, en]) {
      for (const id of CHAPTERS) expect(d.scenes.chapters[id].trim()).not.toBe("");
      for (const id of CHAPTERS.filter((c) => c !== "contact") as Exclude<(typeof CHAPTERS)[number], "contact">[]) expect(d.scenes.bridges[id].trim()).not.toBe("");
      expect(d.footer.contactTitle).toBeTruthy();
    }
    expect(vi.scenes.bridges.hero).not.toBe(en.scenes.bridges.hero);
  });
  it("chương ghim có số nhịp khớp số ý nội dung", () => {
    expect(STEPS.problem).toBe(vi.problem.items.length);
    expect(STEPS.services).toBe(vi.services.items.length);
    expect(STEPS.deliverables).toBe(vi.deliverables.items.length);
    expect(STEPS.process).toBe(vi.process.steps.length);
    expect(STEPS.trust).toBe(vi.trust.points.length);
    expect(Object.keys(PIN_VH).every((k) => (CHAPTERS as readonly string[]).includes(k))).toBe(true);
  });
});

import { describe, expect, it } from "vitest";
import { BACKDROP, DEVICES, DI, DK, G, GI, PARAMS, SCREENS, SI, STRIDE, direct, writeScene } from "@/features/web-design/story/director";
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
  const u = marks.map((_, i) => [i / 9, (i + 0.9) / 9] as [number, number]);
  const scr = (out: Float32Array, d: (typeof DEVICES)[number]) => out[G.length + DI[d] * STRIDE + DK.scr]!;
  const op = (out: Float32Array, d: (typeof DEVICES)[number]) => out[G.length + DI[d] * STRIDE + DK.op]!;

  it("mọi chương, mọi nhịp cho ra số hữu hạn, ảnh màn hình hợp lệ", () => {
    for (const id of CHAPTERS) for (const p of [0, 0.2, 0.5, 0.8, 1]) for (const audit of [null, "none", "outdated", "campaign"]) {
      const out = writeScene(buf(), id, p, audit, 0.5, p);
      expect(Array.from(out).every(Number.isFinite), `${id} ${p} ${audit}`).toBe(true);
      for (const d of DEVICES) { expect(scr(out, d)).toBeGreaterThanOrEqual(0); expect(scr(out, d)).toBeLessThan(SCREENS.length); }
    }
  });

  it("chương Vấn đề: mỗi ý một màn hình lỗi khác nhau trên điện thoại, 3D sang trái", () => {
    const s = [0.1, 0.5, 0.9].map((p) => scr(writeScene(buf(), "problem", p, null, 0), "phone"));
    expect(new Set(s).size).toBe(3);
    expect(s[0]).toBe(SI["phone-bad1"]);
    expect(writeScene(buf(), "problem", 0.5, null, 0)[GI.lens]).toBe(-1);
    expect(writeScene(buf(), "audit", 0.5, null, 0)[GI.lens]).toBe(1);
  });

  it("lựa chọn tự kiểm tra đổi màn hình điện thoại", () => {
    const a = writeScene(buf(), "audit", 0.5, "none", 0);
    const b = writeScene(buf(), "audit", 0.5, "campaign", 0);
    expect(scr(a, "phone")).toBe(SI["phone-blank"]);
    expect(scr(b, "phone")).toBe(SI["phone-landing"]);
  });

  it("quy trình: màn hình laptop đi từ phác thảo tới lên mạng, hạt sáng theo bước", () => {
    const ps = [0.1, 0.3, 0.5, 0.7, 0.85];
    expect(ps.map((p) => scr(writeScene(buf(), "process", p, null, 0), "laptop"))).toEqual(
      ["screen-wire", "screen-gray", "screen-site", "screen-test", "screen-live"].map((k) => SI[k as keyof typeof SI]));
    expect(ps.map((p) => writeScene(buf(), "process", p, null, 0)[GI.bead])).toEqual([0, 1, 2, 3, 4]);
    expect(scr(writeScene(buf(), "process", 0.97, null, 0), "laptop")).toBe(SI["scene-ownership"]);
  });

  it("cuối chương trước zoom, màn hình thiết bị nguồn đã là ảnh nền sắp phóng to", () => {
    for (const [id, next] of [["hero", "problem"], ["services", "deliverables"], ["process", "trust"]] as const) {
      const bd = BACKDROP[next]!;
      expect(scr(writeScene(buf(), id, 1, null, 0), bd.from)).toBe(SI[bd.img]);
      expect(op(writeScene(buf(), id, 1, null, 0), bd.from)).toBe(1);
    }
  });

  it("zoom toàn trang: vào chương có ảnh nền thì ảnh nở dần, ở trong chương thì phủ kín, rời chương thì mờ đi", () => {
    const i = CHAPTERS.indexOf("hero");
    const z = [0, 0.2, 0.4, 0.6, 0.9].map((lt) => direct({ i, p: 1, lt }, null, 0, u, buf(), buf(), buf()));
    expect(z[0]![GI.back]).toBe(0);
    for (const o of z.slice(1)) { expect(o[GI.back]).toBe(1); expect(o[GI.zoomImg]).toBe(SI["scene-street"]); expect(o[GI.zoomFrom]).toBe(DI.laptop); }
    expect(z[1]![GI.zoom]).toBeGreaterThan(0);
    expect(z[2]![GI.zoom]).toBeGreaterThan(z[1]![GI.zoom]!);
    expect(z[3]![GI.zoom]).toBe(1);
    // Camera chưa rời đi khi ảnh còn đang nở.
    expect(z[2]![GI.camX]).toBeCloseTo(z[0]![GI.camX]!, 5);
    const inside = direct({ i: CHAPTERS.indexOf("problem"), p: 0.5, lt: 0 }, null, 0, u, buf(), buf(), buf());
    expect(inside[GI.zoom]).toBe(1); expect(inside[GI.back]).toBe(1);
    const leave = [0.2, 0.5, 0.8].map((lt) => direct({ i: CHAPTERS.indexOf("problem"), p: 1, lt }, null, 0, u, buf(), buf(), buf())[GI.back]!);
    expect(leave[0]).toBeGreaterThan(leave[1]!); expect(leave[1]).toBeGreaterThan(leave[2]!);
    const after = direct({ i: CHAPTERS.indexOf("audit"), p: 0.5, lt: 0 }, null, 0, u, buf(), buf(), buf());
    expect(after[GI.back]).toBe(0);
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
      for (const k of ["camX", "lookY", "lens"] as const) expect(end[GI[k]]).toBeCloseTo(start[GI[k]]!, 4);
    }
  });

  it("cảnh liên hệ: điện thoại rung, màn hình chat hoá thành form theo cuộn", () => {
    const out = writeScene(buf(), "contact", 0.5, null, 1, 0.3);
    expect(out[GI.shake]).toBe(1);
    expect(out[GI.morph]).toBeCloseTo(0.3);
    expect(scr(out, "phone")).toBe(SI["phone-chat"]);
    expect(writeScene(buf(), "contact", 0.5, null, 1, 4)[GI.morph]).toBe(1);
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

describe("tự chạy nhịp", () => {
  it("chạy qua đủ mọi nhịp rồi dừng ở nhịp cuối, chưa hiện câu nối", async () => {
    const { autoProgress, autoEnd } = await import("@/features/web-design/story/timeline");
    for (const id of CHAPTERS) {
      const n = STEPS[id];
      if (n < 2) continue;
      const seen = new Set<number>();
      for (let i = 0; i <= 100; i++) seen.add(stepOf(autoProgress(n, i / 100, 0), n));
      expect(seen.size).toBe(n);
      expect(autoEnd(n)).toBeLessThan(0.86);
      expect(autoProgress(n, 1, 0)).toBe(autoEnd(n));
      expect(autoProgress(n, 1, 1)).toBe(1);
    }
  });
});

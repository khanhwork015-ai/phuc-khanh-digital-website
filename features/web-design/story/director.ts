// "Đạo diễn" của câu chuyện 3D: từ vị trí cuộn (chương, nhịp) ra toàn bộ trạng thái cảnh.
// v4: nhân vật là các thiết bị (laptop, điện thoại, tablet) có màn hình chạy website của một khách hàng
// giả định (Mây Bakery, ảnh tự vẽ ở public/story). Mỗi chương thiết bị đổi vị trí (phải, trái, giữa, băng chuyền)
// và có 3 cú zoom: màn hình thiết bị phóng to thành ảnh nền toàn trang của chương kế.
// Sợi chỉ vàng vẫn nối các chương. File thuần toán (không import three) để test được.

import { CHAPTERS, STEPS, ease, stepOf, type ChapterId } from "./timeline";

/** Ảnh trên màn hình thiết bị và ảnh nền toàn trang (public/story/<id>.svg). */
export const SCREENS = [
  "screen-site", "screen-wire", "screen-gray", "screen-test", "screen-live",
  "phone-site", "phone-bad1", "phone-bad2", "phone-bad3", "phone-landing", "phone-chat", "phone-blank",
  "tablet-catalog", "scene-street", "scene-handover", "scene-ownership",
] as const;
export type ScreenId = (typeof SCREENS)[number];
export const SI = Object.fromEntries(SCREENS.map((s, i) => [s, i])) as Record<ScreenId, number>;

export const DEVICES = ["laptop", "phone", "tablet"] as const;
export type DeviceId = (typeof DEVICES)[number];
export const DI = { laptop: 0, phone: 1, tablet: 2 } as const;

/** Tham số chung (thứ tự cố định để nội suy mảng). lens: 1 = 3D ở vùng phải, -1 = vùng trái, 0 = giữa. */
export const G = [
  "camX", "camY", "camZ", "lookX", "lookY", "lookZ", "lens",
  "draw", "bead", "ring", "morph", "dust", "fade", "shake",
  "zoom", "zoomImg", "zoomFrom", "back",
] as const;
export type GKey = (typeof G)[number];
export const GI = Object.fromEntries(G.map((k, i) => [k, i])) as Record<GKey, number>;
/** Mỗi thiết bị: x y z rx ry rz s op lid scr (toạ độ thế giới; lid chỉ dùng cho laptop, 1 = mở hẳn). */
export const STRIDE = 10;
export const DK = { x: 0, y: 1, z: 2, rx: 3, ry: 4, rz: 5, s: 6, op: 7, lid: 8, scr: 9 } as const;
export const PARAMS = G.length + DEVICES.length * STRIDE;
/** Tham số rời rạc: không nội suy, đổi ngay. */
export const DISCRETE = new Set<number>([GI.bead, GI.zoomImg, GI.zoomFrom, ...DEVICES.map((_, d) => G.length + d * STRIDE + DK.scr)]);

// ---------- Không gian: mỗi chương một trạm trên sợi chỉ ----------
export const SPACING = 20;
export const anchor = (i: number) => ({ x: i * SPACING, y: [0, -1, 0.8, 0, -0.6, 0.4, 0, -0.4, 0][i] ?? 0, z: 0 });
/** Hạt quy trình trên sợi chỉ (so với trạm), gom gọn dưới thiết bị. */
export const BEAD_X = [-4.4, -2.2, 0, 2.2, 4.4];
export const THREAD_Y = -3.3;

/** Ảnh nền toàn trang của chương, và thiết bị có màn hình phóng to thành ảnh đó. */
export const BACKDROP: Partial<Record<ChapterId, { img: ScreenId; from: DeviceId }>> = {
  problem: { img: "scene-street", from: "laptop" },
  deliverables: { img: "scene-handover", from: "tablet" },
  trust: { img: "scene-ownership", from: "laptop" },
};

type Dev = { x: number; y: number; z?: number; rx?: number; ry?: number; rz?: number; s?: number; op?: number; lid?: number; scr: ScreenId };
type Scene = { look: [number, number, number]; dist: number; lens: number; dev: Record<DeviceId, Dev>; g: Partial<Record<GKey, number>> };

const clamp01 = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x);
const smooth = (a: number, b: number, x: number) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };

function sceneAt(id: ChapterId, p: number, audit: string | null, morph: number): Scene {
  const A = anchor(CHAPTERS.indexOf(id));
  const step = stepOf(p, STEPS[id]);
  const look: [number, number, number] = [A.x, A.y, 0];
  const hidden = (dx: number, scr: ScreenId): Dev => ({ x: A.x + dx, y: A.y, z: -2, s: 0.6, op: 0, scr });
  switch (id) {
    case "hero": {
      // Laptop mở nắp, điện thoại đứng cạnh. Cuối chương: laptop quay thẳng, màn hình chuyển sang ảnh phố đêm (sắp zoom).
      const open = 0.62 + 0.38 * smooth(0, 0.3, p);
      const face = smooth(0.55, 0.95, p);
      return {
        look, dist: 12.6 - face * 0.8, lens: 1,
        dev: {
          laptop: { x: A.x - 0.2, y: A.y - 0.3, z: 0, rx: 0.32 - face * 0.24, ry: -0.55 * (1 - face), lid: open, scr: p < 0.62 ? "screen-site" : "scene-street" },
          phone: { x: A.x + 2.3 + face * 1.5, y: A.y - 0.75, z: 1.1, ry: -0.35, rz: 0.04, s: 0.78, op: 1 - smooth(0.5, 0.75, p), scr: "phone-site" },
          tablet: hidden(-3, "tablet-catalog"),
        },
        g: { dust: 1 },
      };
    }
    case "problem":
      // Trên nền phố đêm: điện thoại bên trái lần lượt cho thấy 3 lỗi hay gặp.
      return {
        look, dist: 12.5, lens: -1,
        dev: {
          laptop: { x: A.x, y: A.y, z: -3, s: 0.8, op: 0, lid: 1, scr: "scene-street" },
          phone: { x: A.x, y: A.y, z: 0.6, rx: 0.06, ry: 0.4 - step * 0.28, rz: step === 1 ? -0.08 : 0.02, s: 1.3, op: 1, scr: (["phone-bad1", "phone-bad2", "phone-bad3"] as const)[step]! },
          tablet: hidden(3, "tablet-catalog"),
        },
        g: { shake: step === 1 ? 0.5 : 0, dust: 0.5 },
      };
    case "audit": {
      const scr: ScreenId = audit === "none" ? "phone-blank" : audit === "outdated" ? "phone-bad2" : audit === "campaign" ? "phone-landing" : "phone-site";
      return {
        look, dist: 12.5, lens: 1,
        dev: { laptop: hidden(-3, "screen-site"), phone: { x: A.x, y: A.y, z: 0, rx: 0.05, ry: -0.35, s: 1.25, op: 1, scr }, tablet: hidden(3, "tablet-catalog") },
        g: { dust: 0.5 },
      };
    }
    case "services": {
      // Băng chuyền: laptop (website doanh nghiệp) → điện thoại (landing page) → tablet (website sản phẩm).
      const dev = {} as Record<DeviceId, Dev>;
      DEVICES.forEach((d, k) => {
        const off = k - step;
        const on = off === 0;
        const scr: ScreenId = d === "laptop" ? "screen-site" : d === "phone" ? "phone-landing" : step === 2 && p > 0.82 ? "scene-handover" : "tablet-catalog";
        dev[d] = { x: A.x + off * 3.1, y: A.y + (on ? 0 : 0.5), z: on ? 0.8 : -1.2, rx: 0.08, ry: -off * 0.45 + (on && d === "laptop" ? -0.25 : 0), s: (on ? 1 : 0.6) * (d === "phone" ? 1.2 : 1), op: on ? 1 : 0.45, lid: 1, scr };
      });
      if (step === 2) { dev.tablet.ry = -0.25 * (1 - smooth(0.7, 0.95, p)); dev.tablet.rx = 0.08 * (1 - smooth(0.7, 0.95, p)); }
      return { look, dist: 13, lens: 1, dev, g: { dust: 0.7 } };
    }
    case "deliverables":
      // Ảnh nền "bàn bàn giao" phủ toàn trang; thiết bị nghỉ.
      return {
        look, dist: 13, lens: 1,
        dev: { laptop: hidden(-3, "screen-wire"), phone: hidden(3, "phone-site"), tablet: { x: A.x, y: A.y, z: -2, s: 0.7, op: 0, scr: "scene-handover" } },
        g: { dust: 0.4 },
      };
    case "process": {
      // 5 bước = 5 hạt trên sợi chỉ; màn hình laptop: phác thảo → khung → hoàn thiện → kiểm tra → lên mạng.
      const scr: ScreenId = step === 4 && p > 0.86 ? "scene-ownership" : (["screen-wire", "screen-gray", "screen-site", "screen-test", "screen-live"] as const)[step]!;
      const face = step === 4 ? smooth(0.7, 0.95, p) : 0;
      return {
        look: [A.x, A.y - 0.4, 0], dist: 13, lens: 1,
        dev: {
          laptop: { x: A.x, y: A.y, z: 0, rx: 0.24 - face * 0.18, ry: (-0.7 + step * 0.32) * (1 - face), lid: 1, s: 1, op: 1, scr },
          phone: hidden(3, "phone-site"), tablet: hidden(-3, "tablet-catalog"),
        },
        g: { bead: step, dust: 0.6 },
      };
    }
    case "trust":
      return {
        look, dist: 12.5, lens: 1,
        dev: { laptop: { x: A.x, y: A.y, z: -2, s: 0.8, op: 0, lid: 1, scr: "scene-ownership" }, phone: hidden(3, "phone-site"), tablet: hidden(-3, "tablet-catalog") },
        g: { ring: (step + 1) / 3, dust: 0.8 },
      };
    case "faq":
      return {
        look, dist: 13.5, lens: 1,
        dev: { laptop: hidden(-3, "screen-live"), phone: { x: A.x + 0.6, y: A.y, z: -1, rx: 0.05, ry: 0.5, rz: -0.05, s: 0.95, op: 0.55, scr: "phone-site" }, tablet: hidden(3, "tablet-catalog") },
        g: { fade: 0.5, dust: 0.5 },
      };
    case "contact":
      // Điện thoại rung như có tin nhắn tới; màn hình (khung chat) bay tới và hoá thành form.
      return {
        look, dist: 12, lens: 1,
        dev: { laptop: hidden(-3, "screen-live"), phone: { x: A.x, y: A.y, z: 0.8, rx: 0.05, ry: -0.25, s: 1.3, op: 1, scr: "phone-chat" }, tablet: hidden(3, "tablet-catalog") },
        g: { shake: 1, morph: clamp01(morph), dust: 1.1 },
      };
  }
}

const DEFAULTS: Record<GKey, number> = {
  camX: 0, camY: 0, camZ: 13, lookX: 0, lookY: 0, lookZ: 0, lens: 1,
  draw: 0, bead: -1, ring: 0, morph: 0, dust: 1, fade: 1, shake: 0,
  zoom: 0, zoomImg: -1, zoomFrom: -1, back: 0,
};

/** Ghi trạng thái một chương vào mảng. `drawAt`: sợi chỉ đã vẽ tới đâu (0..1 toàn đường). */
export function writeScene(out: Float32Array, id: ChapterId, p: number, audit: string | null, drawAt: number, morph = 0) {
  const s = sceneAt(id, p, audit, morph);
  const g: Record<GKey, number> = { ...DEFAULTS, ...s.g };
  [g.lookX, g.lookY, g.lookZ] = s.look;
  g.camX = s.look[0]; g.camY = s.look[1] + 0.4; g.camZ = s.look[2] + s.dist;
  g.lens = s.lens;
  g.draw = drawAt;
  const bd = BACKDROP[id];
  if (bd) { g.zoom = 1; g.back = 1; g.zoomImg = SI[bd.img]; g.zoomFrom = DI[bd.from]; }
  G.forEach((k, i) => (out[i] = g[k]));
  DEVICES.forEach((d, i) => {
    const v = s.dev[d];
    const o = G.length + i * STRIDE;
    out[o] = v.x; out[o + 1] = v.y; out[o + 2] = v.z ?? 0;
    out[o + 3] = v.rx ?? 0; out[o + 4] = v.ry ?? 0; out[o + 5] = v.rz ?? 0;
    out[o + 6] = v.s ?? 1; out[o + 7] = v.op ?? 1; out[o + 8] = v.lid ?? 1; out[o + 9] = SI[v.scr];
  });
  return out;
}

/**
 * Trạng thái mục tiêu toàn cảnh. `u` = mốc sợi chỉ của từng chương [vào, ra] (0..1 theo chiều dài).
 * Khi đang chuyển chương (lt > 0) mọi thứ nội suy từ cuối chương i sang đầu chương i+1; camera nhô lên, lùi ra.
 * Zoom: vào chương có ảnh nền → màn hình thiết bị phóng to ra toàn trang (zoom 0→1); rời chương đó → ảnh nền mờ dần.
 */
export function direct(st: { i: number; p: number; lt: number }, audit: string | null, morph: number, u: [number, number][], a: Float32Array, b: Float32Array, out: Float32Array) {
  const i = Math.min(CHAPTERS.length - 1, Math.max(0, st.i));
  const id = CHAPTERS[i]!;
  const [uin, uout] = u[i] ?? [0, 0];
  writeScene(a, id, st.p, audit, uin + (uout - uin) * st.p, morph);
  const j = i + 1;
  if (st.lt <= 0 || j >= CHAPTERS.length) {
    out.set(a);
    return out;
  }
  const t = ease(st.lt);
  const [nin] = u[j] ?? [uout, uout];
  const idJ = CHAPTERS[j]!;
  writeScene(a, id, 1, audit, uout, morph);
  writeScene(b, idJ, 0, audit, nin, morph);
  for (let k = 0; k < out.length; k++) out[k] = DISCRETE.has(k) ? (t < 0.5 ? a[k]! : b[k]!) : a[k]! + (b[k]! - a[k]!) * t;
  const arc = Math.sin(Math.PI * t);
  out[GI.camY] = out[GI.camY]! + arc * 1.6;
  out[GI.camZ] = out[GI.camZ]! + arc * 3.5;

  const bi = BACKDROP[id], bj = BACKDROP[idJ];
  if (!bi && bj) {
    // Zoom vào: ảnh trên màn hình thiết bị phóng to ra toàn trang; thiết bị đó mờ đi ngay khi ảnh tách ra.
    // Camera giữ nguyên cho tới khi ảnh đã nở gần kín trang, rồi mới lướt sang chương kế (phía sau ảnh).
    out[GI.zoom] = smooth(0, 0.6, st.lt); out[GI.back] = 1; out[GI.zoomImg] = SI[bj.img]; out[GI.zoomFrom] = DI[bj.from];
    const tc = smooth(0.45, 1, st.lt);
    for (const k of [GI.camX, GI.camY, GI.camZ, GI.lookX, GI.lookY, GI.lookZ]) out[k] = a[k]! + (b[k]! - a[k]!) * tc;
    const o = G.length + DI[bj.from] * STRIDE;
    out[o + DK.op] = a[o + DK.op]! * (1 - smooth(0.04, 0.3, st.lt));
    for (let d = 0; d < DEVICES.length; d++) {
      const od = G.length + d * STRIDE;
      if (od !== o && a[od + DK.op]! < 0.01) out[od + DK.op] = b[od + DK.op]! * smooth(0.55, 1, st.lt);
    }
    // Thiết bị nguồn đứng yên (không bay theo camera) để điểm bắt đầu zoom khớp với màn hình.
    for (const k of [DK.x, DK.y, DK.z, DK.rx, DK.ry, DK.rz, DK.s, DK.lid]) out[o + k] = a[o + k]!;
    out[GI.lens] = a[GI.lens]! + (b[GI.lens]! - a[GI.lens]!) * smooth(0.5, 1, st.lt);
  } else if (bi && !bj) {
    // Rời ảnh nền: ảnh mờ dần, thiết bị của chương kế hiện lên.
    out[GI.zoom] = 1; out[GI.back] = 1 - t; out[GI.zoomImg] = SI[bi.img]; out[GI.zoomFrom] = DI[bi.from];
  }
  return out;
}

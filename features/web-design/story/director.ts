// "Đạo diễn" của câu chuyện 3D: từ vị trí cuộn (chương, nhịp) ra toàn bộ trạng thái cảnh.
// Ý tưởng chủ đạo "Sợi chỉ vàng": logo chuông Phúc Khánh Digital là nhân vật chính, luôn nằm trong vùng 3D
// riêng (không đè lên chữ). Sợi chỉ vàng – hành trình của khách – vẽ dần theo cuộn, nối các chương và kết thúc
// khi chuông rung ở phần Liên hệ. Mỗi nhịp nội dung đổi đúng một phần của logo.
// File thuần toán (không import three) để test được.

import { CHAPTERS, STEPS, ease, stepOf, type ChapterId } from "./timeline";

export type PartKind = "bell" | "rim" | "handle" | "orbit" | "clapper" | "letter" | "pixel";
export type PartDef = { id: string; kind: PartKind };

/** Các bộ phận của logo chuông PKD (hình học dựng trong engine.ts). */
export const PARTS: PartDef[] = [
  { id: "bell", kind: "bell" },
  { id: "rim", kind: "rim" },
  { id: "handle", kind: "handle" },
  { id: "orbit", kind: "orbit" },
  { id: "clapper", kind: "clapper" },
  { id: "P", kind: "letter" },
  { id: "K", kind: "letter" },
  { id: "px1", kind: "pixel" },
  { id: "px2", kind: "pixel" },
  { id: "px3", kind: "pixel" },
];
export const PI_ = Object.fromEntries(PARTS.map((b, i) => [b.id, i])) as Record<string, number>;

/** Tham số chung (thứ tự cố định để nội suy mảng). */
export const G = [
  "camX", "camY", "camZ", "lookX", "lookY", "lookZ",
  "siteX", "siteY", "siteZ", "siteRx", "siteRy", "siteRz", "siteS",
  "wire", "scan", "glow", "draw", "hl", "bead", "ring", "morph", "dust", "fade", "swing",
] as const;
export type GKey = (typeof G)[number];
export const GI = Object.fromEntries(G.map((k, i) => [k, i])) as Record<GKey, number>;
export const STRIDE = 9; // x y z rx ry rz sx sy fill (độ lệch so với vị trí gốc trong logo)
export const PARAMS = G.length + PARTS.length * STRIDE;

type T = { x?: number; y?: number; z?: number; rx?: number; ry?: number; rz?: number; sx?: number; sy?: number; fill?: number };
type Layout = (b: PartDef, i: number) => T;

function rand(i: number, k: number) {
  const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return (s - Math.floor(s)) * 2 - 1;
}

// ---------- Bố cục logo ----------
const whole: Layout = () => ({});
/** Logo "chưa làm đúng việc", mức 1..3 cộng dồn: chữ PK trôi mất (khách không hiểu bạn là ai) → bị ép chật
 *  (điện thoại) → quả chuông rơi (không còn cách liên hệ: chuông không thể rung). */
const broken = (level: number): Layout => (b, i) => {
  const t: T = {};
  if (level >= 1 && b.kind === "letter") {
    t.x = b.id === "P" ? 0.2 : 1.5; t.y = (b.id === "P" ? 2.3 : 1.5) + rand(i, 1) * 0.3; t.z = 0.8; t.rz = b.id === "P" ? 0.6 : -0.7; t.ry = rand(i, 2) * 0.8; t.fill = 0.7;
  }
  if (level >= 1 && b.kind === "pixel") { t.x = 1.2 + rand(i, 3) * 1.2; t.y = 1 + rand(i, 4); t.z = rand(i, 5) * 1.5; t.rz = rand(i, 6) * 1.2; }
  if (level >= 2) { t.sx = (t.sx ?? 1) * 0.55; t.sy = (t.sy ?? 1) * 1.05; t.x = (t.x ?? 0) * 0.55; }
  if (level >= 3 && b.kind === "clapper") { t.y = -3.2; t.x = 0.9; t.z = 0.6; t.fill = 0.25; }
  if (level >= 3 && b.kind === "orbit") { t.rz = 0.5; t.ry = 0.4; t.y = -0.4; }
  return t;
};
/** Bàn giao: lắp dần từng bộ phận. Bộ phận chưa tới lượt nằm tản ra, nhỏ, trong suốt. */
const ORDER: Record<PartKind, number> = { bell: 0, rim: 0, orbit: 1, handle: 2, clapper: 3, letter: 4, pixel: 4 };
const assembled = (step: number): Layout => (b) => {
  if (ORDER[b.kind] <= step) return {};
  // Bộ phận chưa lắp: thu nhỏ, chờ phía trên bên phải (trong vùng 3D, không lấn sang cột chữ).
  const a = ORDER[b.kind] * 0.5;
  return { x: 0.8 + Math.cos(a) * 1.2, y: 1.6 + Math.sin(a) * 0.6, z: 0.8, sx: 0.3, sy: 0.3, fill: 0 };
};
/** Ba ô pixel lớn lên thành ba khối dịch vụ (ngang: website doanh nghiệp, dọc: landing page, vuông: danh mục). */
export const SERVICE_SHAPES: [number, number][] = [[2.4, 1.7], [1.2, 2.7], [2.0, 2.0]];
export const PIXEL_SIZE = [0.36, 0.28, 0.2];
/** Vị trí gốc của 3 ô pixel trong logo (góc trên phải, như logo gốc). */
export const PIXEL_POS: [number, number, number][] = [[1.6, 1.35, 0.7], [2.0, 1.72, 0.55], [2.3, 2.02, 0.4]];
const services = (focus: number): Layout => (b) => {
  const k = ["px1", "px2", "px3"].indexOf(b.id);
  if (k < 0) return { z: -3, sx: 0.7, sy: 0.7, y: 0.6, fill: 0.06 };
  const on = k === focus;
  const [w, h] = SERVICE_SHAPES[k]!;
  const s = PIXEL_SIZE[k]!;
  const [bx, by, bz] = PIXEL_POS[k]!;
  // Khối đang nói tới ở giữa, hai khối còn lại lùi ra sau hai bên (gọn trong vùng 3D).
  const others = [0, 1, 2].filter((x) => x !== focus);
  const side = others.indexOf(k) === 0 ? -1 : 1;
  const ax = on ? 0 : side * 2.1, ay = on ? -0.1 : 0.9, az = on ? 1.2 : -1.2;
  return { x: ax - bx, y: ay - by, z: az - bz, rx: 0.1, ry: on ? 0 : -side * 0.5, sx: (w / s) * (on ? 0.95 : 0.4), sy: (h / s) * (on ? 0.95 : 0.4), fill: on ? 1 : 0.45 };
};

// ---------- Không gian: mỗi chương một trạm trên sợi chỉ ----------
export const SPACING = 20;
export const anchor = (i: number) => ({ x: i * SPACING, y: [0, -1, 0.8, 0, -0.6, 0.4, 0, -0.4, 0][i] ?? 0, z: 0 });
/** Hạt quy trình trên sợi chỉ (so với trạm), gom gọn dưới logo. */
export const BEAD_X = [-4.4, -2.2, 0, 2.2, 4.4];
export const THREAD_Y = -3.3;

type Scene = { look: [number, number, number]; dist: number; rot: [number, number, number]; s?: number; layout: Layout; g: Partial<Record<GKey, number>> };

function sceneAt(id: ChapterId, p: number, audit: string | null, morph: number): Scene {
  const A = anchor(CHAPTERS.indexOf(id));
  const step = stepOf(p, STEPS[id]);
  const look: [number, number, number] = [A.x, A.y, A.z];
  switch (id) {
    case "hero": {
      const e = ease(p);
      return { look, dist: 13 - e * 0.5, rot: [0.12, -0.55 + e * 0.55, 0], layout: whole, g: { wire: 0.15, glow: 0.8, dust: 1 } };
    }
    case "problem":
      return { look, dist: 13, rot: [0.1, -0.2 + step * 0.12, 0.03 * step], layout: broken(step + 1), g: { wire: 0.25, glow: step >= 2 ? 0 : 0.4, hl: step === 0 ? PI_.P! : step === 1 ? PI_.bell! : PI_.clapper!, dust: 0.6 } };
    case "audit": {
      const layout: Layout =
        audit === "none" ? (b) => (b.kind === "bell" || b.kind === "rim" ? { fill: 0.15 } : { sx: 0.01, sy: 0.01, fill: 0 })
        : audit === "outdated" ? (b, i) => ({ ...broken(1)(b, i), fill: 0.4 })
        : audit === "campaign" ? (b) => (b.kind === "clapper" ? { sx: 1.7, sy: 1.7, z: 1.2 } : { fill: 0.18 })
        : () => ({ fill: 0.08 });
      return { look, dist: 12.5, rot: [0.05, -0.25, 0], layout, g: { wire: 1, scan: 1, glow: audit ? 1 : 0.3, hl: audit === "campaign" ? PI_.clapper! : -1, dust: 0.5 } };
    }
    case "services":
      return { look, dist: 13.5, rot: [0.04, 0.1 - step * 0.1, 0], layout: services(step), g: { wire: 0.08, glow: 0.4, dust: 0.7 } };
    case "deliverables":
      return { look, dist: 13.5, rot: [0.1, -0.45 + step * 0.18, 0], layout: assembled(step), g: { wire: step === 0 ? 1 : 0.2, glow: step >= 3 ? 1 : 0.5, hl: [PI_.bell!, PI_.orbit!, PI_.handle!, PI_.clapper!, PI_.P!][step]!, dust: 0.8 } };
    case "process":
      // 5 bước = 5 hạt trên sợi chỉ; logo được "làm" dần: phác → khung → hoàn thiện → kiểm tra → bàn giao (sáng).
      return { look: [A.x, A.y - 0.6, 0], dist: 14, rot: [0.06, -0.9 + step * 0.45, 0], s: 0.85, layout: () => ({ fill: [0.05, 0.4, 1, 1, 1][step]! }), g: { wire: [1, 0.7, 0.15, 0.15, 0.1][step]!, scan: step === 3 ? 1 : 0, glow: step === 4 ? 1.4 : 0.4, bead: step, dust: 0.6 } };
    case "trust":
      return { look, dist: 13, rot: [0.08, -0.4 + p * 0.8, 0], layout: whole, g: { wire: 0.1, glow: 0.8, ring: (step + 1) / 3, dust: 0.8 } };
    case "faq":
      return { look, dist: 14, rot: [0.1, 0.5, -0.04], s: 0.85, layout: whole, g: { wire: 0.1, glow: 0.4, fade: 0.4, dust: 0.5 } };
    case "contact":
      // Chuông rung khi khách liên hệ; quả chuông phát sáng rồi hoá thành form.
      return { look, dist: 11.5, rot: [0.05, -0.15, 0], layout: whole, g: { wire: 0.1, glow: 1.6, morph: Math.min(1, Math.max(0, morph)), swing: 1, dust: 1.2 } };
  }
}

const DEFAULTS: Record<GKey, number> = {
  camX: 0, camY: 0, camZ: 13, lookX: 0, lookY: 0, lookZ: 0, siteX: 0, siteY: 0, siteZ: 0, siteRx: 0, siteRy: 0, siteRz: 0, siteS: 1,
  wire: 0.2, scan: 0, glow: 0.5, draw: 0, hl: -1, bead: -1, ring: 0, morph: 0, dust: 1, fade: 1, swing: 0,
};

/** Ghi trạng thái một chương vào mảng. `drawAt`: sợi chỉ đã vẽ tới đâu (0..1 toàn đường). */
export function writeScene(out: Float32Array, id: ChapterId, p: number, audit: string | null, drawAt: number, morph = 0) {
  const s = sceneAt(id, p, audit, morph);
  const g: Record<GKey, number> = { ...DEFAULTS, ...s.g };
  g.lookX = s.look[0]; g.lookY = s.look[1]; g.lookZ = s.look[2];
  g.camX = s.look[0]; g.camY = s.look[1] + 0.5; g.camZ = s.look[2] + s.dist;
  g.siteX = s.look[0]; g.siteY = s.look[1]; g.siteZ = s.look[2];
  g.siteRx = s.rot[0]; g.siteRy = s.rot[1]; g.siteRz = s.rot[2]; g.siteS = s.s ?? 1;
  g.draw = drawAt;
  G.forEach((k, i) => (out[i] = g[k]));
  PARTS.forEach((b, i) => {
    const t = s.layout(b, i);
    const o = G.length + i * STRIDE;
    out[o] = t.x ?? 0; out[o + 1] = t.y ?? 0; out[o + 2] = t.z ?? 0;
    out[o + 3] = t.rx ?? 0; out[o + 4] = t.ry ?? 0; out[o + 5] = t.rz ?? 0;
    out[o + 6] = t.sx ?? 1; out[o + 7] = t.sy ?? 1; out[o + 8] = t.fill ?? 1;
  });
  return out;
}

/**
 * Trạng thái mục tiêu toàn cảnh. `u` = mốc sợi chỉ của từng chương [vào, ra] (0..1 theo chiều dài).
 * Khi đang chuyển chương (lt > 0) mọi thứ nội suy từ cuối chương i sang đầu chương i+1; camera
 * nhô lên, lùi ra và logo nghiêng theo như đang bay dọc sợi chỉ.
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
  writeScene(a, id, 1, audit, uout, morph);
  writeScene(b, CHAPTERS[j]!, 0, audit, nin, morph);
  for (let k = 0; k < out.length; k++) out[k] = a[k]! + (b[k]! - a[k]!) * t;
  const arc = Math.sin(Math.PI * t);
  out[GI.camY] = out[GI.camY]! + arc * 2;
  out[GI.camZ] = out[GI.camZ]! + arc * 4.5;
  out[GI.siteRy] = out[GI.siteRy]! + arc * 0.9;
  out[GI.siteRz] = out[GI.siteRz]! - arc * 0.15;
  for (const k of ["hl", "bead"] as const) out[GI[k]] = t < 0.5 ? a[GI[k]]! : b[GI[k]]!;
  return out;
}

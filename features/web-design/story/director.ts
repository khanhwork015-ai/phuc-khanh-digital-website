// "Đạo diễn" của câu chuyện 3D: từ vị trí cuộn (chương, nhịp) ra toàn bộ trạng thái cảnh.
// Ý tưởng chủ đạo: một trang web (nhân vật chính) luôn ở giữa khung hình, đi dọc một sợi chỉ vàng
// – hành trình của khách từ "đây là ai?" tới "liên hệ ngay". Mỗi chương là một chặng trên sợi chỉ,
// mỗi nhịp nội dung làm trang web thay đổi đúng theo ý đang nói.
// File thuần toán (không import three) để test được.

import { CHAPTERS, STEPS, ease, stepOf, type ChapterId } from "./timeline";

export type BlockKind = "frame" | "bar" | "text" | "cta" | "media" | "card";
export type BlockDef = { id: string; kind: BlockKind; w: number; h: number; x: number; y: number; layer: number };

// Trang web mẫu (đơn vị thế giới; gốc ở tâm khung 6 × 4.2).
export const BLOCKS: BlockDef[] = [
  { id: "frame", kind: "frame", w: 6, h: 4.2, x: 0, y: 0, layer: 0 },
  { id: "nav", kind: "bar", w: 5.4, h: 0.22, x: 0, y: 1.6, layer: 1 },
  { id: "title1", kind: "text", w: 3.0, h: 0.34, x: -1.1, y: 0.95, layer: 3 },
  { id: "title2", kind: "text", w: 2.2, h: 0.34, x: -1.5, y: 0.5, layer: 3 },
  { id: "lead", kind: "bar", w: 2.6, h: 0.12, x: -1.3, y: 0.12, layer: 2 },
  { id: "cta", kind: "cta", w: 1.2, h: 0.36, x: -2.1, y: -0.34, layer: 4 },
  { id: "media", kind: "media", w: 2.0, h: 1.55, x: 1.6, y: 0.55, layer: 2 },
  { id: "card1", kind: "card", w: 1.65, h: 0.95, x: -1.85, y: -1.25, layer: 2 },
  { id: "card2", kind: "card", w: 1.65, h: 0.95, x: 0, y: -1.25, layer: 2 },
  { id: "card3", kind: "card", w: 1.65, h: 0.95, x: 1.85, y: -1.25, layer: 2 },
  { id: "footer", kind: "bar", w: 5.4, h: 0.14, x: 0, y: -1.95, layer: 1 },
];
export const BI = Object.fromEntries(BLOCKS.map((b, i) => [b.id, i])) as Record<string, number>;

/** Tham số chung (thứ tự cố định để nội suy mảng). */
export const G = [
  "camX", "camY", "camZ", "lookX", "lookY", "lookZ",
  "siteX", "siteY", "siteZ", "siteRx", "siteRy", "siteRz", "siteS",
  "wire", "scan", "glow", "draw", "hl", "svc", "svcShow", "bead", "key", "docs", "ring", "morph", "dust", "fade",
] as const;
export type GKey = (typeof G)[number];
export const GI = Object.fromEntries(G.map((k, i) => [k, i])) as Record<GKey, number>;
export const STRIDE = 9; // x y z rx ry rz sx sy fill
export const PARAMS = G.length + BLOCKS.length * STRIDE;

type T = { x: number; y: number; z: number; rx?: number; ry?: number; rz?: number; sx?: number; sy?: number; fill?: number };

// ---------- Bố cục trang web ----------
function rand(i: number, k: number) {
  const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return (s - Math.floor(s)) * 2 - 1;
}
const base = (b: BlockDef): T => ({ x: b.x, y: b.y, z: b.layer * 0.05 });
const exploded = (b: BlockDef, k: number): T => ({ x: b.x, y: b.y, z: b.layer * k });
const PHONE: Record<string, [number, number, number?, number?]> = {
  frame: [0, 0, 2.5, 5.4 / 4.2], nav: [0, 2.3, 2.1], title1: [0, 1.75, 2.1], title2: [-0.35, 1.32, 1.4], lead: [0, 0.96, 2.1],
  cta: [-0.45, 0.56, 1.2], media: [0, -0.3, 2.1, 0.75], card1: [0, -1.38, 2.1, 0.4], card2: [0, -1.86, 2.1, 0.4], card3: [0, -2.34, 2.1, 0.4], footer: [0, -2.62, 2.1],
};
const phone = (b: BlockDef): T => {
  const [x, y, w = b.w, sy = 1] = PHONE[b.id] ?? [b.x, b.y];
  return { x, y, z: b.layer * 0.05, sx: b.id === "frame" ? w / b.w : Math.min(1, w / b.w), sy };
};
/** Website "rối": chữ xáo trộn, nhồi nhét trên điện thoại, nút liên hệ rơi mất. Mức 1..3 cộng dồn. */
const broken = (b: BlockDef, i: number, level: number): T => {
  const t = base(b);
  if (level >= 1 && (b.kind === "text" || b.id === "lead")) {
    t.x += rand(i, 1) * 0.9; t.y += rand(i, 2) * 0.5; t.z += 0.4 + rand(i, 3) * 0.5; t.rz = rand(i, 4) * 0.35; t.ry = rand(i, 5) * 0.6; t.fill = 0.75;
  }
  if (level >= 2) {
    // Khung co lại cỡ điện thoại nhưng nội dung không co theo: tràn, chồng lên nhau.
    if (b.id === "frame") { t.sx = 0.42; t.sy = 1.15; }
    else { t.x *= 0.55; t.z += 0.15 * b.layer; t.rz = (t.rz ?? 0) + rand(i, 6) * 0.12; }
  }
  if (level >= 3 && b.kind === "cta") { t.y = -3.6; t.x = 1.2; t.rx = 1.3; t.rz = 0.8; t.fill = 0.15; }
  return t;
};
const blueprint = (b: BlockDef): T => ({ ...base(b), fill: b.kind === "frame" ? 0.25 : 0.05 });
const converge = (b: BlockDef): T =>
  b.kind === "cta" ? { x: 0, y: 0, z: 1.2, sx: 2.2, sy: 2.2 } : { x: b.x * 0.12, y: b.y * 0.12, z: -0.6, sx: 0.15, sy: 0.15, fill: 0 };
/** Thẻ biến thành các ô nhập của form (nhịp "Form liên hệ lưu lại thông tin khách"). */
const withForm = (b: BlockDef): T => {
  const t = base(b);
  const k = ["card1", "card2", "card3"].indexOf(b.id);
  if (k >= 0) { t.x = 0.6; t.y = -0.75 - k * 0.42; t.sx = 4.3 / b.w; t.sy = 0.3; }
  if (b.id === "cta") { t.x = 1.95; t.y = -1.95; t.z = 0.4; }
  if (b.id === "footer") { t.y = -2.05; t.fill = 0.4; }
  return t;
};

// ---------- Không gian: mỗi chương một trạm trên sợi chỉ ----------
export const SPACING = 22;
export const anchor = (i: number) => ({ x: i * SPACING, y: [0, -1.2, 0.8, 0, -0.6, 0.4, 0, -0.4, 0][i] ?? 0, z: 0 });
/** Vị trí 3 mô hình dịch vụ (chương services) so với trạm. */
export const SERVICE_OFFSETS = [-9, 0, 9];
/** Vị trí các hạt trên sợi chỉ ở chương quy trình (so với trạm). */
export const BEAD_X = [-7, -3.5, 0, 3.5, 7];
export const THREAD_Y = -3.1;

type Scene = { look: [number, number, number]; dist: number; tilt?: number; site: [number, number, number]; rot: [number, number, number]; s?: number; layout: (b: BlockDef, i: number) => T; g: Partial<Record<GKey, number>> };

/** Trạng thái của chương `id` tại tiến độ p (0..1), lựa chọn tự kiểm tra `audit`. */
function sceneAt(id: ChapterId, p: number, audit: string | null, morph: number, mobile: boolean): Scene {
  const ci = CHAPTERS.indexOf(id);
  const A = anchor(ci);
  const step = stepOf(p, STEPS[id]);
  const at = (dx = 0, dy = 0, dz = 0): [number, number, number] => [A.x + dx, A.y + dy, A.z + dz];
  switch (id) {
    case "hero": {
      const e = ease(p);
      return { look: mobile ? at(0, 1.1 * (1 - e)) : at(-2.4 * (1 - e), 1.1 * (1 - e)), dist: 15 - e * 1.5, site: at(), s: mobile ? 0.8 + 0.2 * e : 1, rot: [0.18 - e * 0.1, -0.55 + e * 0.3, 0], layout: (b) => exploded(b, 0.42 * (1 - e) + 0.05), g: { wire: 0.4, glow: 0.7, dust: 1 } };
    }
    case "problem": {
      const lvl = step + 1;
      return { look: at(), dist: 14, site: at(), rot: [0.12, -0.28 + step * 0.12, 0.04 * step], layout: (b, i) => broken(b, i, lvl), g: { wire: 0.3, glow: lvl >= 3 ? 0 : 0.3, hl: lvl === 1 ? BI.title1! : lvl === 2 ? BI.frame! : BI.cta!, dust: 0.6 } };
    }
    case "audit": {
      const layout =
        audit === "none" ? (b: BlockDef): T => ({ ...base(b), fill: b.kind === "frame" ? 0.2 : 0, sx: b.kind === "frame" ? 1 : 0.6, sy: b.kind === "frame" ? 1 : 0.6 })
        : audit === "outdated" ? (b: BlockDef, i: number): T => ({ ...broken(b, i, 1), fill: 0.45 })
        : audit === "campaign" ? phone
        : blueprint;
      return { look: at(), dist: 13.5, site: at(), rot: [0.05, -0.18, 0], layout, g: { wire: 1, scan: 1, glow: audit ? 0.8 : 0.3, dust: 0.5 } };
    }
    case "services": {
      // Camera lướt qua 3 mô hình theo từng nhịp; trang web chính là mô hình thứ nhất (website doanh nghiệp).
      return { look: at(SERVICE_OFFSETS[step]), dist: 13, site: at(SERVICE_OFFSETS[0]), rot: [0.06, 0.12 - step * 0.12, 0], layout: base, g: { wire: 0.25, glow: step === 0 ? 1 : 0.4, svc: step, svcShow: 1, hl: -1, dust: 0.7 } };
    }
    case "deliverables": {
      const layout = step === 0 ? blueprint : step >= 3 ? withForm : base;
      return { look: at(), dist: 13.5, site: at(), rot: [0.08, -0.32 + step * 0.06, 0], layout, g: { wire: step === 0 ? 1 : 0.2, glow: step === 3 ? 1.2 : 0.6, hl: step === 1 ? BI.nav! : -1, key: step >= 2 ? 1 : 0, docs: step >= 4 ? 1 : 0, dust: 0.8 } };
    }
    case "process": {
      // 5 bước = 5 hạt trên sợi chỉ; trang web được làm dần lên theo từng bước.
      const layout = step === 0 ? (b: BlockDef): T => ({ ...base(b), fill: 0.04 }) : step === 1 ? blueprint : step === 4 ? phone : base;
      const lookX = BEAD_X[step]! * 0.35;
      return { look: at(lookX, -0.6), dist: 17, site: at(lookX, 0.6), rot: [0.04, -0.2, 0], s: 0.82, layout, g: { wire: step <= 1 ? 1 : 0.25, scan: step === 3 ? 1 : 0, glow: step === 4 ? 1.2 : 0.4, bead: step + p * 0, dust: 0.6 } };
    }
    case "trust": {
      return { look: at(), dist: 12.5, site: at(), rot: [0.05, -0.35 + p * 0.5, 0.02], layout: phone, g: { wire: 0.25, glow: 0.8, ring: (step + 1) / 3, dust: 0.8 } };
    }
    case "faq": {
      return { look: at(), dist: 14, site: at(0, 0.3), rot: [0.1, 0.3, -0.03], layout: phone, g: { wire: 0.2, glow: 0.5, fade: 0.55, dust: 0.5 } };
    }
    case "contact": {
      const m = clamp01(morph);
      return { look: at(), dist: 12, site: at(), rot: [0, -0.1 * (1 - m), 0], layout: converge, g: { wire: 0.3, glow: 1.5, morph: m, dust: 1.2 } };
    }
  }
}

function clamp01(x: number) { return x < 0 ? 0 : x > 1 ? 1 : x; }

const DEFAULTS: Record<GKey, number> = {
  camX: 0, camY: 0, camZ: 15, lookX: 0, lookY: 0, lookZ: 0, siteX: 0, siteY: 0, siteZ: 0, siteRx: 0, siteRy: 0, siteRz: 0, siteS: 1,
  wire: 0.3, scan: 0, glow: 0.5, draw: 0, hl: -1, svc: 0, svcShow: 0, bead: -1, key: 0, docs: 0, ring: 0, morph: 0, dust: 1, fade: 1,
};

/** Ghi trạng thái một chương vào mảng. `drawAt` cho biết sợi chỉ đã được vẽ tới đâu (0..1 toàn đường). */
export function writeScene(out: Float32Array, id: ChapterId, p: number, audit: string | null, drawAt: number, morph = 0, mobile = false) {
  const s = sceneAt(id, p, audit, morph, mobile);
  const g: Record<GKey, number> = { ...DEFAULTS, ...s.g };
  g.lookX = s.look[0]; g.lookY = s.look[1]; g.lookZ = s.look[2];
  g.camX = s.look[0]; g.camY = s.look[1] + 0.4; g.camZ = s.look[2] + s.dist;
  g.siteX = s.site[0]; g.siteY = s.site[1]; g.siteZ = s.site[2];
  g.siteRx = s.rot[0]; g.siteRy = s.rot[1]; g.siteRz = s.rot[2]; g.siteS = s.s ?? 1;
  g.draw = drawAt;
  G.forEach((k, i) => (out[i] = g[k]));
  BLOCKS.forEach((b, i) => {
    const t = s.layout(b, i);
    const o = G.length + i * STRIDE;
    out[o] = t.x; out[o + 1] = t.y; out[o + 2] = t.z;
    out[o + 3] = t.rx ?? 0; out[o + 4] = t.ry ?? 0; out[o + 5] = t.rz ?? 0;
    out[o + 6] = t.sx ?? 1; out[o + 7] = t.sy ?? 1; out[o + 8] = t.fill ?? 1;
  });
  return out;
}

/**
 * Trạng thái mục tiêu toàn cảnh. `u` = mốc sợi chỉ của từng chương [vào, ra] (0..1 theo chiều dài).
 * Khi đang chuyển chương (lt > 0) mọi thứ nội suy từ cuối chương i sang đầu chương i+1, camera
 * nhô lên và lùi ra một chút như đang bay dọc sợi chỉ.
 */
export function direct(
  st: { i: number; p: number; lt: number },
  audit: string | null,
  morph: number,
  u: [number, number][],
  a: Float32Array,
  b: Float32Array,
  out: Float32Array,
  mobile = false,
) {
  const i = Math.min(CHAPTERS.length - 1, Math.max(0, st.i));
  const id = CHAPTERS[i]!;
  const [uin, uout] = u[i] ?? [0, 0];
  writeScene(a, id, st.p, audit, uin + (uout - uin) * st.p, morph, mobile);
  const j = i + 1;
  if (st.lt <= 0 || j >= CHAPTERS.length) {
    out.set(a);
    return out;
  }
  const t = ease(st.lt);
  const [nin] = u[j] ?? [uout, uout];
  writeScene(a, id, 1, audit, uout, morph, mobile);
  writeScene(b, CHAPTERS[j]!, 0, audit, nin, morph, mobile);
  for (let k = 0; k < out.length; k++) out[k] = a[k]! + (b[k]! - a[k]!) * t;
  // Đường bay: camera nhô lên và lùi ra giữa hai cảnh.
  const arc = Math.sin(Math.PI * t);
  out[GI.camY] = out[GI.camY]! + arc * 2.2;
  out[GI.camZ] = out[GI.camZ]! + arc * 5;
  // Chỉ số rời rạc không nội suy: lấy theo nửa chặng.
  for (const k of ["hl", "bead"] as const) out[GI[k]] = t < 0.5 ? a[GI[k]]! : b[GI[k]]!;
  return out;
}

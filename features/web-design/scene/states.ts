// Kịch bản 3D theo cuộn: "giải phẫu một website" (PRD FR-07).
// Mỗi section của trang ứng với một trạng thái của cùng một bộ khối; cuộn trang = nội suy giữa các trạng thái.
// File này thuần dữ liệu/toán, không import three, để test được và để kịch bản dễ chỉnh.

export const SCENE_IDS = ["hero", "problem", "audit", "services", "deliverables", "process", "trust", "faq", "contact"] as const;
export type SceneId = (typeof SCENE_IDS)[number];

export type BlockKind = "frame" | "bar" | "text" | "cta" | "media" | "card";
export type BlockDef = { id: string; kind: BlockKind; w: number; h: number; x: number; y: number; layer: number };

// Bố cục một trang web mẫu (đơn vị thế giới 3D, gốc ở tâm khung 6 × 4.2).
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

// Mỗi khối có 9 số: x y z rx ry rz sx sy fill(độ đậm mặt). Wire (đường phác thảo) là tham số chung.
export const BLOCK_STRIDE = 9;
// Tham số chung. gx: lệch ngang theo tỉ lệ bề rộng khung nhìn (0.26 = lệch phải, nhường chỗ cho chữ);
// gy/gz: đơn vị thế giới; gr*: góc xoay nhóm; gs: hệ số co giãn; wire: đường phác thảo; scan: tia quét;
// glow: độ sáng nút liên hệ; dim: độ đậm cả lớp 3D; spark: hạt bụi sáng.
export const GLOBAL_KEYS = ["gx", "gy", "gz", "grx", "gry", "grz", "gs", "wire", "scan", "glow", "dim", "spark"] as const;
export const GLOBAL_COUNT = GLOBAL_KEYS.length;
export const PARAM_COUNT = GLOBAL_COUNT + BLOCKS.length * BLOCK_STRIDE;

type T = { x: number; y: number; z: number; rx?: number; ry?: number; rz?: number; sx?: number; sy?: number; fill?: number };
type Layout = (b: BlockDef, i: number) => T;
type Globals = Partial<Record<(typeof GLOBAL_KEYS)[number], number>>;

// Ngẫu nhiên có hạt giống: cùng kết quả mọi lần tải trang.
function rand(i: number, k: number) {
  const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return (s - Math.floor(s)) * 2 - 1;
}

const assembled: Layout = (b) => ({ x: b.x, y: b.y, z: b.layer * 0.02 });
const exploded = (k: number): Layout => (b) => ({ x: b.x, y: b.y, z: b.layer * k });
// "Website chưa làm đúng việc": các phần rời rạc, lệch, nút liên hệ chìm đi.
const scattered: Layout = (b, i) =>
  b.kind === "frame"
    ? { x: 0, y: 0, z: -1.2, rz: 0.06, fill: 0.25 }
    : {
        x: b.x * 1.25 + rand(i, 1) * 1.4,
        y: b.y * 1.2 + rand(i, 2) * 1.1,
        z: rand(i, 3) * 1.6,
        rx: rand(i, 4) * 0.7,
        ry: rand(i, 5) * 0.8,
        rz: rand(i, 6) * 0.5,
        fill: b.kind === "cta" ? 0.2 : 0.6,
      };
// "Tự kiểm tra": chỉ còn khung dây, mọi thứ thẳng hàng để soi.
const blueprint: Layout = (b) => ({ x: b.x, y: b.y, z: b.layer * 0.04, fill: b.kind === "cta" ? 0.6 : 0.06 });
// "Ba nhóm dịch vụ": ba thẻ tiến lên trước, phần còn lại lùi ra sau.
const trio: Layout = (b) => {
  const idx = ["card1", "card2", "card3"].indexOf(b.id);
  if (idx >= 0) return { x: (idx - 1) * 2.25, y: 0.1, z: 1.4 + (idx === 1 ? 0.4 : 0), ry: (1 - idx) * 0.18, sx: 1.2, sy: 2.3 };
  return { x: b.x * 0.9, y: b.y * 0.9, z: -1.6, fill: 0.18 };
};
// "Bạn nhận được gì": bản hoàn chỉnh, phẳng, sạch.
const finished: Layout = (b) => ({ x: b.x, y: b.y, z: b.layer * 0.05 });
// "Quy trình": tách lớp như file thiết kế, xem nghiêng.
const layers: Layout = (b) => ({ x: b.x * 0.9, y: b.y * 0.9, z: b.layer * 0.75 - 1.2 });
// "Cam kết": cùng nội dung, bố cục lại cho điện thoại (ưu tiên di động).
const PHONE: Record<string, [number, number, number?, number?]> = {
  // x, y, sx (bề ngang tuyệt đối), sy (hệ số)
  frame: [0, 0, 2.5, 5.4 / 4.2],
  nav: [0, 2.3, 2.1],
  title1: [0, 1.75, 2.1],
  title2: [-0.35, 1.32, 1.4],
  lead: [0, 0.96, 2.1],
  cta: [-0.45, 0.56, 1.2],
  media: [0, -0.3, 2.1, 0.75],
  card1: [0, -1.38, 2.1, 0.4],
  card2: [0, -1.86, 2.1, 0.4],
  card3: [0, -2.34, 2.1, 0.4],
  footer: [0, -2.62, 2.1],
};
const phone: Layout = (b) => {
  const [x, y, w = b.w, sy = 1] = PHONE[b.id] ?? [b.x, b.y];
  return { x, y, z: b.layer * 0.05, sx: b.id === "frame" ? w / b.w : Math.min(1, w / b.w), sy };
};
// "Liên hệ": mọi thứ hội tụ về một nút liên hệ.
const converge: Layout = (b) =>
  b.kind === "cta" ? { x: 0, y: 0, z: 1.2, sx: 1.9, sy: 1.9 } : { x: b.x * 0.15, y: b.y * 0.15, z: -0.6, sx: 0.2, sy: 0.2, fill: 0 };

type SceneDef = { layout: Layout; g: Globals; mobile?: Globals };

export const SCENES: Record<SceneId, SceneDef> = {
  hero: { layout: exploded(0.34), g: { grx: 0.16, gry: -0.5, wire: 0.35, glow: 0.6, spark: 1 }, mobile: { gy: -2.75, gs: 0.78, dim: 0.8 } },
  problem: { layout: scattered, g: { grx: 0.22, gry: -0.25, grz: 0.06, wire: 0.25, glow: 0, dim: 0.6 } },
  audit: { layout: blueprint, g: { gry: -0.12, wire: 1, scan: 1, glow: 0.3, dim: 0.85 } },
  services: { layout: trio, g: { grx: 0.05, gry: -0.2, wire: 0.45, glow: 0.2, dim: 0.5 } },
  deliverables: { layout: finished, g: { grx: 0.04, gry: -0.28, wire: 0.15, glow: 1, dim: 0.7 } },
  process: { layout: layers, g: { grx: -0.95, gry: 0, grz: 0.55, gs: 0.9, wire: 0.6, glow: 0.5, dim: 0.65 } },
  trust: { layout: phone, g: { grx: 0.06, gry: -0.4, grz: 0.03, wire: 0.25, glow: 0.7, dim: 0.75 } },
  faq: { layout: phone, g: { grx: 0.12, gry: 0.35, grz: -0.04, wire: 0.2, glow: 0.4, dim: 0.4 } },
  contact: { layout: converge, g: { gx: -0.25, gy: -2.1, gry: -0.15, wire: 0.3, glow: 1.4, dim: 0.8, spark: 1.6 }, mobile: { gx: 0, gy: -2.6, dim: 0.55 } },
};

const GLOBAL_DEFAULTS: Required<Globals> = { gx: 0.24, gy: 0, gz: 0, grx: 0, gry: 0, grz: 0, gs: 1, wire: 0.3, scan: 0, glow: 0.5, dim: 1, spark: 1 };

/** Ghi trạng thái của một scene vào mảng tham số. `mobile`: màn hình hẹp (3D nằm giữa, mờ hơn). */
export function writeScene(out: Float32Array, id: SceneId, mobile: boolean) {
  const def = SCENES[id];
  // Điện thoại: chữ chiếm gần hết bề ngang, nên 3D chỉ làm nền rất mờ, trừ hero và liên hệ (có khoảng trống riêng).
  const g = { ...GLOBAL_DEFAULTS, ...def.g, ...(mobile ? { gx: 0, dim: Math.min(0.2, def.g.dim ?? 1), scan: (def.g.scan ?? 0) * 0.4 } : undefined), ...(mobile ? def.mobile : undefined) };
  GLOBAL_KEYS.forEach((k, i) => (out[i] = g[k]));
  BLOCKS.forEach((b, i) => {
    const t = def.layout(b, i);
    const o = GLOBAL_COUNT + i * BLOCK_STRIDE;
    out[o] = t.x; out[o + 1] = t.y; out[o + 2] = t.z;
    out[o + 3] = t.rx ?? 0; out[o + 4] = t.ry ?? 0; out[o + 5] = t.rz ?? 0;
    out[o + 6] = t.sx ?? 1; out[o + 7] = t.sy ?? 1; out[o + 8] = t.fill ?? 1;
  });
  return out;
}

export const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/**
 * Vị trí cuộn liên tục: phần nguyên = section đang chiếm giữa màn hình, phần lẻ = đã đi qua bao nhiêu.
 * `tops`/`heights` đo bằng getBoundingClientRect, `focus` = toạ độ y tham chiếu trong viewport.
 */
export function scrollProgress(tops: number[], heights: number[], focus: number) {
  if (tops.length === 0) return 0;
  for (let i = tops.length - 1; i >= 0; i--) {
    const top = tops[i]!, h = heights[i] ?? 0;
    if (top <= focus) {
      const f = h > 0 ? (focus - top) / h : 0;
      return i + Math.min(1, Math.max(0, f));
    }
  }
  return 0;
}

/** Trộn hai scene kề nhau. Giữ nguyên trạng thái ở nửa đầu section, chuyển cảnh ở nửa sau. */
export function blendAt(progress: number, ids: readonly SceneId[], mobile: boolean, a: Float32Array, b: Float32Array, out: Float32Array) {
  if (ids.length === 0) return { index: 0, local: 0, t: 0 };
  const last = ids.length - 1;
  const i = Math.min(last, Math.max(0, Math.floor(progress)));
  const j = Math.min(last, i + 1);
  const t = i === j ? 0 : smoothstep(0.45, 1, progress - i);
  writeScene(a, ids[i]!, mobile);
  writeScene(b, ids[j]!, mobile);
  for (let k = 0; k < out.length; k++) out[k] = a[k]! + (b[k]! - a[k]!) * t;
  return { index: i, local: progress - i, t };
}

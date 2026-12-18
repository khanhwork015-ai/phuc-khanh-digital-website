// Dòng thời gian chung của cả trang: chữ (DOM) và 3D đọc cùng một nguồn, nên luôn khớp nhau.
// Thuần toán, không phụ thuộc DOM, để test được.

export const CHAPTERS = ["hero", "problem", "audit", "services", "deliverables", "process", "trust", "faq", "contact"] as const;
export type ChapterId = (typeof CHAPTERS)[number];

/** Số "nhịp" trong mỗi chương: mỗi nhịp ứng với một ý nội dung và một trạng thái 3D. */
export const STEPS: Record<ChapterId, number> = { hero: 1, problem: 3, audit: 1, services: 3, deliverables: 5, process: 5, trust: 3, faq: 1, contact: 1 };
/** Chương được ghim (sticky) và độ dài cuộn tính theo chiều cao màn hình. Chương không ghim cuộn tự nhiên. */
export const PIN_VH: Partial<Record<ChapterId, number>> = { hero: 190, problem: 170, services: 170, deliverables: 175, process: 175, trust: 165 };

/**
 * Tự chạy nhịp: chương ghim có nhiều nhịp sẽ dừng cuộn khi chạm đầu màn hình, tự chạy hết các nhịp theo thời gian,
 * rồi mới cho cuộn tiếp. Phần cuộn còn lại của chương chỉ dùng cho câu nối và chuyển cảnh.
 */
export const AUTO_STEP_MS = 1000;
/** Tiến độ của chương khi đã chạy xong mọi nhịp (đứng ở đầu nhịp cuối, chưa hiện câu nối). */
export function autoEnd(steps: number) {
  return Math.min(0.82, (steps - 1) / steps + 0.02);
}
/** Tiến độ hiệu lực: t = phần thời gian tự chạy đã qua (0..1), scroll = tiến độ cuộn sau khi mở khoá (0..1). */
export function autoProgress(steps: number, t: number, scroll: number) {
  const a = autoEnd(steps);
  return t < 1 ? a * clamp(t) : a + (1 - a) * clamp(scroll);
}

export type Rect = { top: number; height: number };
export type TimelineState = {
  /** Chương hiện tại */
  i: number;
  /** Tiến độ trong chương hiện tại 0..1 */
  p: number;
  /** Tiến độ chuyển sang chương kế 0..1 (camera bay giữa hai cảnh) */
  lt: number;
  /** Tiến độ riêng từng chương (để DOM cập nhật nhịp) */
  ps: number[];
};

const clamp = (x: number) => (x <= 0 ? 0 : x > 1 ? 1 : x);

/** Tiến độ của một chương: chương ghim tính trên đoạn được ghim; chương thường tính từ lúc vào tới lúc đáy chạm đáy màn hình. */
export function chapterProgress(r: Rect, vh: number, pinned: boolean) {
  if (pinned) {
    const range = r.height - vh;
    return range > 0 ? clamp(-r.top / range) : clamp(-r.top / vh);
  }
  return clamp((vh - r.top) / Math.max(1, r.height));
}

export function computeTimeline(rects: Rect[], pinned: boolean[], vh: number): TimelineState {
  const ps = rects.map((r, k) => chapterProgress(r, vh, pinned[k] ?? false));
  let i = 0;
  for (let k = 0; k < rects.length; k++) if (rects[k]!.top <= vh * 0.35) i = k;
  const next = rects[i + 1];
  // Chuyển cảnh: khi chương kế đi từ đáy màn hình lên tới 35% chiều cao.
  const lt = next ? clamp((vh - next.top) / (vh * 0.65)) : 0;
  return { i, p: ps[i] ?? 0, lt, ps };
}

/** Nhịp đang hoạt động của một chương (0..steps-1). */
export function stepOf(p: number, steps: number) {
  return Math.min(steps - 1, Math.max(0, Math.floor(p * steps * 0.999 + 0.0001)));
}

export const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Kho dùng chung giữa Timeline (DOM) và engine 3D (chunk tải sau).
type Listener = () => void;
export const store = {
  state: { i: 0, p: 0, lt: 0, ps: [] as number[] } as TimelineState,
  audit: null as string | null,
  /** 0..1: nút liên hệ 3D đã hoá thành form tới đâu (theo vị trí form trên màn hình). */
  morph: 0,
  listeners: new Set<Listener>(),
  set(s: TimelineState) {
    this.state = s;
    this.listeners.forEach((l) => l());
  },
};

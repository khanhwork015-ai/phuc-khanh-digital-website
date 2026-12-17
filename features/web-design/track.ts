// Lớp đo lường (analytics-events.md). Chưa gửi đi đâu cho tới khi PO duyệt công cụ analytics.
// Không bao giờ truyền giá trị trường form vào đây.
type Params = Record<string, string | number | boolean>;

export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("pkd:track", { detail: { event, params } }));
}

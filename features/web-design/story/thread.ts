// Đường đi của sợi chỉ vàng qua các trạm. Trả về điểm điều khiển + chỉ số điểm vào/ra của từng chương.
import { BEAD_X, SERVICE_OFFSETS, THREAD_Y, anchor } from "./director";
import { CHAPTERS } from "./timeline";

export type P3 = [number, number, number];

export function threadPath() {
  const pts: P3[] = [[-8.5, -2.2, -2.5], [-6, THREAD_Y + 0.2, -1.6]];
  const marks: [number, number][] = [];
  CHAPTERS.forEach((id, i) => {
    const A = anchor(i);
    const y = A.y + THREAD_Y;
    const entry = id === "hero" ? 0 : pts.length;
    if (id === "problem") {
      // Nút rối quanh trang web.
      pts.push([A.x - 7, y, -1]);
      const n = 12;
      for (let k = 0; k <= n; k++) {
        const a = -Math.PI / 2 - k * ((Math.PI * 2 * 1.7) / n);
        pts.push([A.x + Math.cos(a) * (3.3 + 0.4 * Math.sin(k * 1.7)), A.y + Math.sin(a) * 2.7, -2.4 + Math.sin(k * 1.31) * 1.3]);
      }
      pts.push([A.x + 7, y, -1]);
    } else if (id === "services") {
      pts.push([A.x + SERVICE_OFFSETS[0]! - 5, y, -1]);
      for (const o of SERVICE_OFFSETS) pts.push([A.x + o, y - 0.15, -0.6]);
      pts.push([A.x + SERVICE_OFFSETS[2]! + 5, y, -1]);
    } else if (id === "process") {
      pts.push([A.x - 10.5, y, -0.4]);
      for (const bx of BEAD_X) pts.push([A.x + bx, y, 0]);
      pts.push([A.x + 10.5, y, -0.4]);
    } else if (id === "contact") {
      // Điểm cuối: sợi chỉ dẫn thẳng vào nút liên hệ.
      pts.push([A.x - 7, y, -0.6], [A.x - 2.6, A.y - 1.6, 0.6], [A.x, A.y, 1.25]);
    } else {
      pts.push([A.x - 7, y, -1], [A.x, y - 0.25, -0.7], [A.x + 7, y, -1]);
    }
    marks.push([entry, pts.length - 1]);
  });
  return { pts, marks };
}

"use client";

import { useEffect, useRef, useState } from "react";
import type { SceneHandle } from "./engine";

// Điều kiện nạp 3D: có WebGL, không bật giảm chuyển động, không bật tiết kiệm dữ liệu.
// Không đạt → giữ poster tĩnh trong hero (US-08), không tải three.js.
function canRun3D() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (conn?.saveData) return false;
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

const idle = (cb: () => void) => {
  const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
  if (w.requestIdleCallback) w.requestIdleCallback(cb, { timeout: 2500 });
  else setTimeout(cb, 300);
};

export function SceneStage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let handle: SceneHandle | undefined;
    let cancelled = false;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const start = () => {
      if (cancelled || handle || !canRun3D() || !canvasRef.current) return;
      // three.js chỉ được tải ở đây, sau khi trang đã vẽ xong nội dung chính.
      import("./engine").then(({ mountScene }) => {
        if (cancelled || !canvasRef.current) return;
        const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]"));
        const mobile = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
        try {
          handle = mountScene(canvasRef.current, sections, { mobile });
          setReady(true);
          document.documentElement.classList.add("scene-on");
        } catch {
          // WebGL lỗi khi khởi tạo: giữ poster tĩnh.
        }
      });
    };
    const stop = () => {
      handle?.dispose();
      handle = undefined;
      setReady(false);
      document.documentElement.classList.remove("scene-on");
    };
    const onMotion = () => (motion.matches ? stop() : start());

    if (document.readyState === "complete") idle(start);
    else window.addEventListener("load", () => idle(start), { once: true });
    motion.addEventListener("change", onMotion);
    return () => {
      cancelled = true;
      motion.removeEventListener("change", onMotion);
      stop();
    };
  }, []);

  return (
    <div aria-hidden="true" className={`scene-stage pointer-events-none fixed inset-0 z-0 ${ready ? "is-ready" : ""}`}>
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}

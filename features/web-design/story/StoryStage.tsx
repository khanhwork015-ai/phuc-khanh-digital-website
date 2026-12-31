"use client";

import { useEffect, useRef, useState } from "react";
import type { StoryHandle } from "./engine";

// Nạp 3D khi: có WebGL, không bật giảm chuyển động, không bật tiết kiệm dữ liệu (lớp "story" do script đầu trang gắn).
// Không đạt → trang hiện bản tĩnh: nội dung xếp dọc bình thường, poster SVG ở hero, không tải three.js.
function webglOk() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

const idle = (cb: () => void) => {
  const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
  if (w.requestIdleCallback) w.requestIdleCallback(cb, { timeout: 2000 });
  else setTimeout(cb, 250);
};

export function StoryStage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    let handle: StoryHandle | undefined;
    let cancelled = false;
    // Desktop giữ nguyên 3D WebGL đầy đủ; tablet / mobile chuyển sang giao diện SVG vector sắc nét + cuộn dọc mượt.
    const compact = window.matchMedia("(pointer: coarse), (max-width: 1100px)");

    const stop = () => {
      handle?.dispose();
      handle = undefined;
      setReady(false);
      root.classList.remove("scene-on");
    };
    const start = () => {
      if (cancelled || handle || compact.matches || !root.classList.contains("story") || !canvasRef.current) return;
      if (!webglOk()) { root.classList.remove("story"); return; }
      // three.js chỉ tải trên desktop, sau khi trang đã vẽ xong nội dung chính.
      import("./engine").then(({ mountStory }) => {
        if (cancelled || compact.matches || !canvasRef.current) return;
        try {
          handle = mountStory(canvasRef.current, { mobile: false, lite: false });
          setReady(true);
          root.classList.add("scene-on");
        } catch {
          root.classList.remove("story");
        }
      });
    };
    const onResizeMode = () => {
      if (compact.matches) {
        stop();
        root.classList.remove("story");
      } else {
        root.classList.add("story");
        start();
      }
      window.dispatchEvent(new Event("resize"));
    };

    if (compact.matches) {
      root.classList.remove("story");
    } else if (document.readyState === "complete") {
      idle(start);
    } else {
      window.addEventListener("load", () => idle(start), { once: true });
    }
    compact.addEventListener("change", onResizeMode);
    return () => {
      cancelled = true;
      compact.removeEventListener("change", onResizeMode);
      stop();
    };
  }, []);

  return (
    <>
      <div aria-hidden="true" className={`scene-stage pointer-events-none fixed inset-0 z-0 ${ready ? "is-ready" : ""}`}>
        <canvas ref={canvasRef} className="relative block h-full w-full" />
      </div>
      {/* Lớp nền mờ sau cột chữ: sợi chỉ / bụi sáng đi ngang qua cũng không làm rối chữ. */}
      <div aria-hidden="true" className="scene-scrim pointer-events-none fixed inset-0 z-[1]" />
    </>
  );
}

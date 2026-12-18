"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import type { AnatomyLayerInfo, AnatomyLayerKey } from "@/messages/types";

const LazyAnatomyCanvas = dynamic(
  () => import("../scene/AnatomyCanvas").then((mod) => mod.AnatomyCanvas),
  { ssr: false }
);

interface WebsiteAnatomyStageProps {
  controlsAria: string;
  layers: AnatomyLayerInfo[];
  disclaimer: string;
}

export function WebsiteAnatomyStage({
  controlsAria,
  layers,
  disclaimer
}: WebsiteAnatomyStageProps) {
  const [activeLayer, setActiveLayer] = useState<AnatomyLayerKey>("structure");
  const [enableWebGL, setEnableWebGL] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);
  const [canvasFailed, setCanvasFailed] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (reduced || connection?.saveData) {
      return;
    }

    const probe = document.createElement("canvas");
    const hasWebGL = Boolean(
      probe.getContext("webgl2") || probe.getContext("webgl")
    );
    if (!hasWebGL) {
      return;
    }

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(() => setEnableWebGL(true), { timeout: 900 });
      return () => {
        if (typeof win.cancelIdleCallback === "function") {
          win.cancelIdleCallback(id);
        }
      };
    }

    const timer = globalThis.setTimeout(() => setEnableWebGL(true), 250);
    return () => globalThis.clearTimeout(timer);
  }, []);

  const handleReady = useCallback(() => setCanvasReady(true), []);
  const handleFail = useCallback(() => setCanvasFailed(true), []);

  const currentInfo = layers.find((layer) => layer.key === activeLayer) ?? layers[0];

  return (
    <div className="mt-8 md:mt-10">
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="relative aspect-[16/10] w-full overflow-hidden hairline-grid md:aspect-[21/9] md:max-h-[400px]">
          <div
            className={`absolute inset-0 flex items-center justify-center p-4 transition-opacity duration-300 md:p-8 ${
              canvasReady && !canvasFailed ? "pointer-events-none opacity-0" : "opacity-100"
            }`}
          >
            <svg
              viewBox="0 0 960 540"
              fill="none"
              role="img"
              aria-label={currentInfo?.title}
              className="h-full w-full max-w-4xl"
            >
              <rect
                x="64"
                y="48"
                width="680"
                height="420"
                rx="16"
                fill="var(--pk-canvas)"
                stroke={activeLayer === "structure" ? "var(--pk-accent)" : "var(--pk-line-strong)"}
                strokeWidth="1.5"
              />
              <line x1="64" y1="92" x2="744" y2="92" stroke="var(--pk-line)" strokeWidth="1" />
              <circle cx="92" cy="70" r="5" fill="var(--pk-fg-3)" />
              <circle cx="110" cy="70" r="5" fill="var(--pk-fg-3)" />
              <circle cx="128" cy="70" r="5" fill="var(--pk-fg-3)" />
              <rect
                x="104"
                y="126"
                width="360"
                height="28"
                rx="6"
                fill="var(--pk-elevated)"
                stroke={activeLayer === "structure" ? "var(--pk-accent)" : "transparent"}
              />
              <rect x="104" y="168" width="310" height="14" rx="4" fill="var(--pk-line-strong)" />
              <rect x="104" y="192" width="260" height="14" rx="4" fill="var(--pk-line)" />
              <rect
                x="104"
                y="234"
                width="210"
                height="46"
                rx="10"
                fill={activeLayer === "conversion" ? "var(--pk-accent)" : "var(--pk-accent-muted)"}
                stroke="var(--pk-accent)"
                strokeWidth="1.2"
              />
              <rect
                x="500"
                y="126"
                width="206"
                height="302"
                rx="12"
                fill="var(--pk-elevated)"
                stroke={activeLayer === "conversion" ? "var(--pk-accent)" : "var(--pk-line-strong)"}
                strokeWidth="1.2"
              />
              <rect x="524" y="156" width="158" height="16" rx="4" fill="var(--pk-line-strong)" />
              <rect x="524" y="192" width="158" height="40" rx="8" fill="var(--pk-canvas)" stroke="var(--pk-line)" />
              <rect x="524" y="246" width="158" height="40" rx="8" fill="var(--pk-canvas)" stroke="var(--pk-line)" />
              <rect
                x="524"
                y="314"
                width="158"
                height="44"
                rx="10"
                fill={activeLayer === "conversion" ? "var(--pk-accent)" : "var(--pk-accent-muted)"}
              />

              <rect
                x="690"
                y="164"
                width="210"
                height="332"
                rx="24"
                fill="var(--pk-surface)"
                stroke={activeLayer === "mobile" ? "var(--pk-accent)" : "var(--pk-line-strong)"}
                strokeWidth="2"
              />
              <rect x="758" y="182" width="74" height="6" rx="3" fill="var(--pk-line-strong)" />
              <rect x="716" y="216" width="158" height="22" rx="5" fill="var(--pk-elevated)" />
              <rect x="716" y="252" width="132" height="12" rx="4" fill="var(--pk-line-strong)" />
              <rect x="716" y="274" width="146" height="108" rx="10" fill="var(--pk-canvas)" stroke="var(--pk-line)" />
              <rect
                x="716"
                y="404"
                width="158"
                height="44"
                rx="10"
                fill={activeLayer === "mobile" ? "var(--pk-accent)" : "var(--pk-accent-muted)"}
              />
            </svg>
          </div>

          {enableWebGL && !canvasFailed && (
            <div className="absolute inset-0">
              <LazyAnatomyCanvas
                activeLayer={activeLayer}
                onReady={handleReady}
                onFail={handleFail}
              />
            </div>
          )}
        </div>

        <div className="border-t border-line bg-surface px-5 py-4 md:px-8 md:py-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="text-body-scale font-semibold text-fg">{currentInfo?.title}</p>
              <p className="mt-1 text-sm-scale text-fg-2">{currentInfo?.description}</p>
            </div>
            <div
              role="tablist"
              aria-label={controlsAria}
              className="flex flex-wrap gap-1.5 rounded-xl border border-line bg-canvas p-1 sm:w-fit sm:flex-nowrap"
            >
              {layers.map((layer) => {
                const selected = layer.key === activeLayer;
                return (
                  <button
                    key={layer.key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveLayer(layer.key)}
                    className={`min-h-[40px] rounded-lg px-3.5 text-sm-scale font-medium whitespace-nowrap transition-colors duration-150 ${
                      selected
                        ? "bg-accent text-accent-fg"
                        : "text-fg-2 hover:text-fg"
                    }`}
                  >
                    {layer.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <p className="mt-3 text-center font-mono text-sm-scale text-fg-3">{disclaimer}</p>
    </div>
  );
}

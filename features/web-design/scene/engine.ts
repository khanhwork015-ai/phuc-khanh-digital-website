// Lớp 3D theo cuộn. Chỉ được nạp bằng dynamic import (SceneStage) khi trình duyệt đủ điều kiện,
// nên three.js không nằm trong JS ban đầu của trang (NFR-01).
import {
  AdditiveBlending,
  AmbientLight,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  DirectionalLight,
  EdgesGeometry,
  ExtrudeGeometry,
  Group,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Points,
  PointsMaterial,
  Scene,
  Shape,
  SRGBColorSpace,
  WebGLRenderer,
} from "three";
import { BLOCKS, BLOCK_STRIDE, GLOBAL_COUNT, PARAM_COUNT, SCENE_IDS, blendAt, scrollProgress, type BlockDef, type SceneId } from "./states";

export type SceneHandle = { dispose: () => void };
type Options = { mobile: boolean; onChapter?: (index: number) => void };

const FOV = 32;
const CAM_Z = 15;

function roundedRect(w: number, h: number, r: number) {
  const s = new Shape();
  const x = -w / 2, y = -h / 2;
  r = Math.min(r, w / 2, h / 2);
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

// Màu lấy từ token CSS đang áp dụng (dark/light), không khai báo màu mới.
function readPalette() {
  const cs = getComputedStyle(document.documentElement);
  const pick = (name: string, fallback: string) => {
    const v = cs.getPropertyValue(name).trim();
    return /^#[0-9a-f]{6}$/i.test(v) ? v : fallback;
  };
  const canvas = pick("--color-canvas", "#09090b");
  return {
    canvas,
    surface: pick("--color-surface", canvas),
    elevated: pick("--color-elevated", canvas),
    fg: pick("--color-fg", "#fafafa"),
    fg2: pick("--color-fg-2", "#a1a1aa"),
    fg3: pick("--color-fg-3", "#8e8e98"),
    ivory: pick("--color-ivory", "#f8ecde"),
    accent: pick("--color-accent", "#e9be57"),
    accentHover: pick("--color-accent-hover", "#f2ce72"),
    light: document.documentElement.dataset.theme === "light",
  };
}
type Palette = ReturnType<typeof readPalette>;

// Hoạ tiết vẽ bằng canvas 2D: "ảnh" trừu tượng cho khối media, dòng chữ giả cho thẻ. Không dùng ảnh bên ngoài.
function paintTexture(kind: "media" | "card", p: Palette) {
  const c = document.createElement("canvas");
  c.width = kind === "media" ? 256 : 192;
  c.height = kind === "media" ? 200 : 112;
  const g = c.getContext("2d")!;
  if (kind === "media") {
    const grd = g.createLinearGradient(0, 0, 0, c.height);
    grd.addColorStop(0, p.elevated);
    grd.addColorStop(1, p.surface);
    g.fillStyle = grd;
    g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = p.accent;
    g.beginPath();
    g.arc(178, 62, 26, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = p.fg3;
    g.globalAlpha = 0.55;
    g.beginPath();
    g.moveTo(0, 200); g.lineTo(70, 110); g.lineTo(130, 160); g.lineTo(190, 100); g.lineTo(256, 170); g.lineTo(256, 200);
    g.fill();
  } else {
    g.fillStyle = p.elevated;
    g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = p.accent;
    g.fillRect(16, 18, 22, 22);
    g.fillStyle = p.fg2;
    g.globalAlpha = 0.7;
    g.fillRect(16, 54, 120, 9);
    g.globalAlpha = 0.4;
    g.fillRect(16, 72, 150, 7);
    g.fillRect(16, 86, 96, 7);
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

type Part = { def: BlockDef; root: Group; mesh: Mesh<ExtrudeGeometry, MeshStandardMaterial>; edges: LineSegments<EdgesGeometry, LineBasicMaterial>; seed: number };

export function mountScene(canvas: HTMLCanvasElement, sections: HTMLElement[], opts: Options): SceneHandle {
  const { mobile } = opts;
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: !mobile, powerPreference: mobile ? "low-power" : "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2));
  renderer.outputColorSpace = SRGBColorSpace;

  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 100);
  camera.position.set(0, 0, CAM_Z);

  const ambient = new AmbientLight(0xffffff, 1.6);
  const key = new DirectionalLight(0xffffff, 1.4);
  key.position.set(-4, 6, 8);
  const glowLight = new PointLight(0xffffff, 0, 9, 1.6);
  scene.add(ambient, key);

  const world = new Group();
  scene.add(world);

  let palette = readPalette();
  const textures: CanvasTexture[] = [];

  const parts: Part[] = BLOCKS.map((def, i) => {
    const depth = def.kind === "frame" ? 0.08 : 0.05;
    const geo = new ExtrudeGeometry(roundedRect(def.w, def.h, def.kind === "frame" ? 0.22 : Math.min(0.12, def.h / 2)), { depth, bevelEnabled: false, curveSegments: 6 });
    geo.translate(0, 0, -depth / 2);
    const mat = new MeshStandardMaterial({ roughness: def.kind === "frame" ? 0.55 : 0.4, metalness: def.kind === "cta" ? 0.35 : 0.05, transparent: true });
    const mesh = new Mesh(geo, mat);
    const edges = new LineSegments(new EdgesGeometry(geo, 30), new LineBasicMaterial({ transparent: true, depthWrite: false }));
    const root = new Group();
    root.add(mesh, edges);
    if (def.kind === "cta") root.add(glowLight);
    world.add(root);
    return { def, root, mesh, edges, seed: i * 1.37 };
  });

  // Mặt "ảnh"/"thẻ" dán bằng một mặt phẳng mỏng phía trước khối.
  const decals: { part: Part; plane: Mesh<PlaneGeometry, MeshBasicMaterial>; kind: "media" | "card" }[] = [];
  for (const part of parts) {
    if (part.def.kind !== "media" && part.def.kind !== "card") continue;
    const plane = new Mesh(new PlaneGeometry(part.def.w * 0.92, part.def.h * 0.86), new MeshBasicMaterial({ transparent: true }));
    plane.position.z = 0.03;
    part.root.add(plane);
    decals.push({ part, plane, kind: part.def.kind });
  }

  // Tia quét cho cảnh "tự kiểm tra".
  const scan = new Mesh(new PlaneGeometry(6.6, 0.05), new MeshBasicMaterial({ transparent: true, blending: AdditiveBlending, depthWrite: false }));
  const scanBand = new Mesh(new PlaneGeometry(6.6, 0.7), new MeshBasicMaterial({ transparent: true, blending: AdditiveBlending, depthWrite: false }));
  scan.position.z = scanBand.position.z = 0.4;
  world.add(scan, scanBand);

  // Hạt sáng: ít hơn trên điện thoại.
  const count = mobile ? 140 : 420;
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 22;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
  }
  const dustGeo = new BufferGeometry();
  dustGeo.setAttribute("position", new BufferAttribute(pos, 3));
  const dust = new Points(dustGeo, new PointsMaterial({ size: mobile ? 0.05 : 0.04, transparent: true, depthWrite: false, sizeAttenuation: true }));
  scene.add(dust);

  function applyPalette() {
    palette = readPalette();
    const accent = new Color(palette.accent);
    for (const p of parts) {
      const k = p.def.kind;
      const base = k === "frame" ? palette.surface : k === "cta" ? palette.accent : k === "text" ? palette.fg : k === "bar" ? palette.fg3 : palette.elevated;
      p.mesh.material.color.set(base);
      p.mesh.material.emissive.set(k === "cta" ? palette.accent : "#000000");
      p.edges.material.color.copy(accent);
    }
    textures.splice(0).forEach((t) => t.dispose());
    for (const d of decals) {
      const t = paintTexture(d.kind, palette);
      textures.push(t);
      d.plane.material.map = t;
      d.plane.material.needsUpdate = true;
    }
    scan.material.color.copy(accent);
    scanBand.material.color.copy(accent);
    glowLight.color.copy(accent);
    dust.material.color.set(palette.light ? palette.accent : palette.accentHover);
    ambient.intensity = palette.light ? 2.2 : 1.6;
    needsRender = true;
  }

  const themeObserver = new MutationObserver(applyPalette);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  // Kích thước: tính phần thế giới nhìn thấy ở z=0 để đặt nhóm 3D theo tỉ lệ khung nhìn.
  let viewW = 1, viewH = 1, autoScale = 1;
  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    viewH = 2 * CAM_Z * Math.tan((FOV * Math.PI) / 360);
    viewW = viewH * camera.aspect;
    // Khung web mẫu rộng 6: chiếm ~44% bề ngang trên desktop, ~86% trên điện thoại.
    autoScale = Math.min(1.1, (viewW * (mobile ? 0.86 : 0.36)) / 6, (viewH * 0.56) / 4.2);
    needsRender = true;
  }

  const target = new Float32Array(PARAM_COUNT);
  const current = new Float32Array(PARAM_COUNT);
  const tmpA = new Float32Array(PARAM_COUNT);
  const tmpB = new Float32Array(PARAM_COUNT);
  const ids: SceneId[] = sections.map((s) => s.dataset.scene as SceneId).filter((id) => (SCENE_IDS as readonly string[]).includes(id));

  function measure() {
    const tops: number[] = [], heights: number[] = [];
    for (const s of sections) {
      const r = s.getBoundingClientRect();
      tops.push(r.top);
      heights.push(r.height);
    }
    return blendAt(scrollProgress(tops, heights, window.innerHeight * 0.55), ids, mobile, tmpA, tmpB, target);
  }

  let pointerX = 0, pointerY = 0, px = 0, py = 0;
  const onPointer = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    pointerX = (e.clientX / window.innerWidth) * 2 - 1;
    pointerY = (e.clientY / window.innerHeight) * 2 - 1;
  };

  let needsRender = true;
  let lastChapter = -1;
  let scanPhase = 0;

  function apply(time: number) {
    const g = current;
    const [gx = 0, gy = 0, gz = 0, grx = 0, gry = 0, grz = 0, gs = 1, wire = 0, scanAmt = 0, glow = 0, dim = 1, spark = 0] = g;
    const idle = mobile ? 0 : 1;
    world.position.set(gx * viewW, gy + Math.sin(time * 0.6) * 0.08 * idle, gz);
    world.rotation.set(grx + py * 0.08, gry + px * 0.14 + Math.sin(time * 0.25) * 0.03 * idle, grz);
    world.scale.setScalar(gs * autoScale);

    for (let i = 0; i < parts.length; i++) {
      const p = parts[i]!;
      const o = GLOBAL_COUNT + i * BLOCK_STRIDE;
      const bob = p.def.kind === "frame" ? 0 : Math.sin(time * 0.9 + p.seed) * 0.04 * idle;
      p.root.position.set(g[o]!, g[o + 1]!, g[o + 2]! + bob);
      p.root.rotation.set(g[o + 3]!, g[o + 4]!, g[o + 5]!);
      p.root.scale.set(Math.max(0.001, g[o + 6]!), Math.max(0.001, g[o + 7]!), 1);
      const fill = Math.max(0, Math.min(1, g[o + 8]!));
      p.mesh.material.opacity = fill * (p.def.kind === "frame" ? 0.92 : 1);
      p.mesh.visible = fill > 0.01;
      p.mesh.material.depthWrite = fill > 0.6;
      p.edges.material.opacity = Math.min(1, wire * (p.def.kind === "frame" ? 0.9 : 0.75) + (1 - fill) * 0.15) * (g[o + 6]! < 0.3 ? g[o + 6]! / 0.3 : 1);
      if (p.def.kind === "cta") {
        p.mesh.material.emissiveIntensity = 0.15 + glow * 0.55;
        glowLight.intensity = glow * 3.2;
      }
    }
    for (const d of decals) {
      const o = GLOBAL_COUNT + parts.indexOf(d.part) * BLOCK_STRIDE;
      d.plane.material.opacity = Math.max(0, Math.min(1, g[o + 8]!));
    }

    const sweep = (Math.sin(scanPhase) * 0.5 + 0.5) * 4 - 2;
    scan.position.y = scanBand.position.y = sweep;
    scan.material.opacity = scanAmt * 0.9;
    scanBand.material.opacity = scanAmt * 0.06;
    scan.visible = scanBand.visible = scanAmt > 0.01;

    dust.rotation.y = time * 0.02;
    dust.position.y = Math.sin(time * 0.15) * 0.3;
    dust.material.opacity = Math.min(1, spark * 0.5);
    canvas.style.opacity = String(Math.max(0, Math.min(1, dim)));
  }

  let raf = 0;
  let last = performance.now();
  let first = true;
  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    const state = measure();
    if (state.index !== lastChapter) {
      lastChapter = state.index;
      opts.onChapter?.(state.index);
    }
    // Giảm chấn: 3D đuổi theo vị trí cuộn, không chiếm quyền cuộn trang (FR-08).
    const k = first ? 1 : 1 - Math.exp(-dt * 4.2);
    first = false;
    let moved = 0;
    for (let i = 0; i < PARAM_COUNT; i++) {
      const d = target[i]! - current[i]!;
      current[i] = current[i]! + d * k;
      moved = Math.max(moved, Math.abs(d));
    }
    px += (pointerX - px) * (1 - Math.exp(-dt * 3));
    py += (pointerY - py) * (1 - Math.exp(-dt * 3));
    const scanning = current[8]! > 0.01;
    if (scanning) scanPhase += dt * 1.6;
    // Điện thoại: chỉ vẽ khi có thay đổi để tiết kiệm pin. Desktop: có chuyển động nền nhẹ.
    if (!mobile || moved > 1e-4 || scanning || needsRender) {
      apply(now / 1000);
      renderer.render(scene, camera);
      needsRender = false;
    }
  }

  const onVisibility = () => {
    cancelAnimationFrame(raf);
    if (!document.hidden) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  };

  resize();
  applyPalette();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", onPointer, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);
  raf = requestAnimationFrame(frame);

  return {
    dispose() {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
      themeObserver.disconnect();
      textures.forEach((t) => t.dispose());
      scene.traverse((o) => {
        const m = o as Partial<Mesh>;
        m.geometry?.dispose();
        const mat = m.material;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else mat?.dispose();
      });
      renderer.dispose();
    },
  };
}

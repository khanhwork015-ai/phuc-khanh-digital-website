// Lớp 3D của câu chuyện. Chỉ nạp bằng dynamic import (StoryStage) khi trình duyệt đủ điều kiện,
// nên three.js không nằm trong JS ban đầu của trang.
//
// v4: nhân vật là laptop / điện thoại / tablet dựng bằng hình khối, màn hình là ảnh tự vẽ (public/story/*.svg).
// Vùng 3D đổi bên theo chương (lens: phải / trái) bằng lệch ống kính (setViewOffset), chữ ở vùng còn lại.
// Zoom toàn trang: một lớp ảnh DOM nằm dưới canvas, bắt đầu đúng ở khung màn hình thiết bị (chiếu 4 góc màn hình
// ra toạ độ trang) rồi nở ra phủ kín màn hình → thành ảnh nền của chương kế.
import {
  AdditiveBlending, AmbientLight, BufferAttribute, BufferGeometry, CanvasTexture, CatmullRomCurve3, Color, DirectionalLight,
  EdgesGeometry, ExtrudeGeometry, Group, LineBasicMaterial, LineSegments, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  Object3D, PerspectiveCamera, PlaneGeometry, PMREMGenerator, Points, PointsMaterial, Scene, Shape, ShapeGeometry, SphereGeometry,
  SRGBColorSpace, Sprite, SpriteMaterial, Texture, TubeGeometry, Vector3, WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { BEAD_X, DEVICES, DISCRETE, DK, G, GI, PARAMS, SCREENS, STRIDE, THREAD_Y, anchor, direct } from "./director";
import { threadPath } from "./thread";
import { CHAPTERS, store } from "./timeline";

export type StoryHandle = { dispose: () => void };

const FOV = 32;
const TUBE_SEG = 1400;
const RADIAL = 6;
const REF_DIST = 13;

function roundedRect(w: number, h: number, r: number) {
  const s = new Shape();
  const x = -w / 2, y = -h / 2;
  r = Math.min(r, w / 2, h / 2);
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}
/** Khối bo góc dày `d`, mặt trước hướng +z, tâm ở gốc. */
function slab(w: number, h: number, r: number, d: number) {
  const g = new ExtrudeGeometry(roundedRect(w, h, r), { depth: d, bevelEnabled: true, bevelThickness: d * 0.25, bevelSize: Math.min(0.03, r * 0.4), bevelSegments: 3, curveSegments: 10 });
  g.translate(0, 0, -d / 2);
  return g;
}

function readPalette() {
  const cs = getComputedStyle(document.documentElement);
  const pick = (n: string, f: string) => {
    const v = cs.getPropertyValue(n).trim();
    return /^#[0-9a-f]{6}$/i.test(v) ? v : f;
  };
  return { accent: pick("--color-accent", "#e9be57"), accentHover: pick("--color-accent-hover", "#f2ce72"), light: document.documentElement.dataset.theme === "light" };
}
type Palette = ReturnType<typeof readPalette>;

function glowTexture(p: Palette) {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, p.accentHover); r.addColorStop(0.25, p.accent); r.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

/** Bàn phím laptop vẽ bằng canvas (chi tiết nhỏ cho mặt đế). */
function keyboardTexture() {
  const c = document.createElement("canvas");
  c.width = 1024; c.height = 680;
  const g = c.getContext("2d")!;
  g.fillStyle = "#17171b"; g.fillRect(0, 0, 1024, 680);
  g.fillStyle = "#0c0c0f";
  const kw = 62, kh = 50, gap = 8, x0 = 60, y0 = 50;
  const key = (x: number, y: number, w: number, h: number) => { g.beginPath(); g.roundRect(x, y, w, h, 8); g.fill(); };
  for (let r = 0; r < 5; r++) for (let k = 0; k < 13; k++) key(x0 + k * (kw + gap), y0 + r * (kh + gap), kw, kh);
  key(x0 + 3 * (kw + gap), y0 + 5 * (kh + gap), 6 * (kw + gap), kh);
  g.strokeStyle = "#2a2a30"; g.lineWidth = 3;
  g.beginPath(); g.roundRect(352, 420, 320, 210, 18); g.stroke();
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

type Screen = { a: Mesh<PlaneGeometry, MeshBasicMaterial>; b: Mesh<PlaneGeometry, MeshBasicMaterial>; cur: number; next: number; fade: number };
type Device = { root: Group; lid?: Group; screen: Screen; bodyMats: MeshStandardMaterial[]; edgeMat: LineBasicMaterial; w: number; h: number };

export function mountStory(canvas: HTMLCanvasElement, opts: { mobile: boolean; lite?: boolean }): StoryHandle {
  const { mobile } = opts;
  // lite = điện thoại/tablet (màn cảm ứng hoặc hẹp): bỏ khử răng cưa, ít hạt bụi, ảnh màn hình nhỏ hơn, chỉ vẽ khi có thay đổi.
  const lite = mobile || !!opts.lite;
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: !lite, powerPreference: lite ? "low-power" : "high-performance" });
  // Độ phân giải tự điều chỉnh: giới hạn trần thấp hơn để tránh nghẽn GPU trên màn HiDPI / iGPU.
  const maxPR = Math.min(window.devicePixelRatio || 1, lite ? 1.0 : 1.25);
  const minPR = Math.min(maxPR, 0.7);
  let pr = maxPR;
  renderer.setPixelRatio(pr);
  renderer.outputColorSpace = SRGBColorSpace;
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 200);
  const ambient = new AmbientLight(0xffffff, 0.4);
  const key = new DirectionalLight(0xffffff, 1.4);
  key.position.set(-5, 8, 10);
  scene.add(ambient, key);

  let palette = readPalette();
  let glowTex = glowTexture(palette);
  let needs = true;

  // ---------- Ảnh màn hình (nạp khi cần, có bộ nhớ đệm) ----------
  const texCache = new Map<number, Texture>();
  const loading = new Set<number>();
  const texFor = (id: number): Texture | null => {
    const hit = texCache.get(id);
    if (hit) return hit;
    if (id >= 0 && id < SCREENS.length && !loading.has(id)) {
      loading.add(id);
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        const sc = lite ? 0.6 : 1;
        const c = document.createElement("canvas");
        c.width = Math.round((img.naturalWidth || 1600) * sc);
        c.height = Math.round((img.naturalHeight || 1000) * sc);
        c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
        const t = new CanvasTexture(c);
        t.colorSpace = SRGBColorSpace;
        t.anisotropy = maxAniso;
        texCache.set(id, t);
        needs = true;
      };
      img.src = `/story/${SCREENS[id]}.svg`;
    }
    return null;
  };

  // ---------- Thiết bị ----------
  const bodyColor = () => (palette.light ? "#d4d0c8" : "#1d1d22");
  function makeScreen(w: number, h: number): Screen {
    const mk = () => new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: 0x0a0a0d, transparent: true, toneMapped: false }));
    const a = mk(), b = mk();
    b.material.opacity = 0;
    return { a, b, cur: -1, next: -1, fade: 0 };
  }
  function makeDevice(kind: (typeof DEVICES)[number]): Device {
    const root = new Group();
    const bodyMat = new MeshStandardMaterial({ color: bodyColor(), metalness: 0.85, roughness: 0.32, transparent: true });
    const edgeMat = new LineBasicMaterial({ transparent: true, opacity: 0.5 });
    if (kind === "laptop") {
      // Đế nằm ngang, nắp xoay quanh bản lề phía sau; cả máy dời xuống để tâm khung hình là màn hình.
      const spin = new Group();
      const base = new Mesh(slab(3.6, 2.4, 0.16, 0.1), bodyMat);
      base.rotation.x = -Math.PI / 2;
      const kb = new Mesh(new PlaneGeometry(3.3, 2.15), new MeshBasicMaterial({ map: keyboardTexture(), transparent: true }));
      kb.rotation.x = -Math.PI / 2;
      kb.position.y = 0.066;
      const edge = new LineSegments(new EdgesGeometry(base.geometry, 30), edgeMat);
      edge.rotation.x = -Math.PI / 2;
      const lid = new Group();
      lid.position.set(0, 0.06, -1.18);
      const lidBody = new Mesh(slab(3.6, 2.3, 0.14, 0.06), bodyMat);
      lidBody.position.y = 1.15;
      const lidEdge = new LineSegments(new EdgesGeometry(lidBody.geometry, 30), edgeMat);
      lidEdge.position.y = 1.15;
      const screen = makeScreen(3.36, 2.1);
      // Mặt trước nắp ở z = 0.03 + vát 0.015: màn hình nằm ngay trên đó.
      screen.a.position.set(0, 1.17, 0.05);
      screen.b.position.set(0, 1.17, 0.052);
      lid.add(lidBody, lidEdge, screen.a, screen.b);
      spin.add(base, kb, edge, lid);
      spin.position.set(0, -0.9, 0.4);
      root.add(spin);
      return { root, lid, screen, bodyMats: [bodyMat], edgeMat, w: 3.36, h: 2.1 };
    }
    const [w, h, sw, sh] = kind === "phone" ? [1.0, 2.06, 0.94, 2.0] : [1.92, 2.52, 1.8, 2.4];
    const body = new Mesh(slab(w, h, kind === "phone" ? 0.16 : 0.12, 0.08), bodyMat);
    const edge = new LineSegments(new EdgesGeometry(body.geometry, 30), edgeMat);
    const screen = makeScreen(sw, sh);
    // Mặt trước thân ở z = 0.04 + vát 0.02.
    screen.a.position.z = 0.064;
    screen.b.position.z = 0.066;
    root.add(body, edge, screen.a, screen.b);
    return { root, screen, bodyMats: [bodyMat], edgeMat, w: sw, h: sh };
  }
  const devices = DEVICES.map((d) => {
    const dev = makeDevice(d);
    scene.add(dev.root);
    return dev;
  });

  // ---------- Lớp ảnh zoom toàn trang (DOM, nằm dưới canvas) ----------
  const stage = canvas.parentElement!;
  const layer = document.createElement("div");
  layer.className = "zoom-layer";
  layer.style.display = "none";
  const layerImg = document.createElement("img");
  layerImg.alt = "";
  layerImg.decoding = "async";
  const layerShade = document.createElement("div");
  layerShade.className = "zoom-shade";
  layer.append(layerImg, layerShade);
  stage.insertBefore(layer, canvas);
  let layerSrc = -1;

  // ---------- Sợi chỉ vàng ----------
  const { pts, marks } = threadPath();
  const curve = new CatmullRomCurve3(pts.map((p) => new Vector3(...p)), false, "centripetal");
  const lengths = curve.getLengths(4000);
  const total = lengths[lengths.length - 1]!;
  const uOf = (idx: number) => (lengths[Math.round((idx / (pts.length - 1)) * 4000)] ?? total) / total;
  const u = marks.map(([a, b]) => [uOf(a), uOf(b)] as [number, number]);
  const threadMat = new MeshBasicMaterial({ transparent: true, opacity: 0.9 });
  const thread = new Mesh(new TubeGeometry(curve, TUBE_SEG, mobile ? 0.045 : 0.035, RADIAL, false), threadMat);
  scene.add(thread);
  const tipMat = new SpriteMaterial({ transparent: true, blending: AdditiveBlending, depthWrite: false });
  const tip = new Sprite(tipMat);
  const tipCore = new Mesh(new SphereGeometry(0.08, 16, 12), threadMat);
  scene.add(tip, tipCore);

  // ---------- Hạt quy trình, vòng cam kết ----------
  const goldMats: MeshStandardMaterial[] = [];
  const A5 = anchor(CHAPTERS.indexOf("process"));
  const beads = BEAD_X.map((bx) => {
    const m = new MeshStandardMaterial({ metalness: 1, roughness: 0.28, transparent: true });
    goldMats.push(m);
    const b = new Mesh(new SphereGeometry(0.2, 24, 16), m);
    b.position.set(A5.x + bx, A5.y + THREAD_Y, 0);
    scene.add(b);
    return b;
  });
  const A6 = anchor(CHAPTERS.indexOf("trust"));
  const ringCurve = new CatmullRomCurve3(Array.from({ length: 48 }, (_, k) => {
    const a = Math.PI / 2 - (k / 48) * Math.PI * 2;
    return new Vector3(Math.cos(a) * 3.0, Math.sin(a) * 2.7, -0.8 + Math.sin(a * 2) * 0.4);
  }), true);
  const ringMesh = new Mesh(new TubeGeometry(ringCurve, 300, 0.03, RADIAL, true), threadMat);
  ringMesh.position.set(A6.x, A6.y, 0);
  scene.add(ringMesh);

  // ---------- Màn hình điện thoại hoá thành form ----------
  const morphMat = new MeshBasicMaterial({ transparent: true, depthWrite: false, depthTest: false });
  const morph = new Mesh(new ShapeGeometry(roundedRect(1, 1, 0.05), 6), morphMat);
  morph.renderOrder = 10;
  scene.add(morph);

  // ---------- Bụi sáng ----------
  const count = mobile ? 120 : lite ? 200 : 320;
  const span = anchor(CHAPTERS.length - 1).x + 30;
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = Math.random() * span - 15;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 16;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 12 - 3;
  }
  const dustGeo = new BufferGeometry();
  dustGeo.setAttribute("position", new BufferAttribute(pos, 3));
  const dust = new Points(dustGeo, new PointsMaterial({ size: mobile ? 0.05 : 0.04, transparent: true, depthWrite: false }));
  scene.add(dust);

  function applyPalette() {
    palette = readPalette();
    for (const m of goldMats) { m.color.set(palette.accent); m.emissive.set(palette.accent); }
    for (const d of devices) { for (const m of d.bodyMats) m.color = new Color(bodyColor()); d.edgeMat.color.set(palette.accent); }
    glowTex.dispose();
    glowTex = glowTexture(palette);
    tipMat.map = glowTex;
    tipMat.needsUpdate = true;
    threadMat.color.set(palette.accent);
    morphMat.color.set(palette.accent);
    dust.material.color.set(palette.light ? palette.accent : palette.accentHover);
    ambient.intensity = palette.light ? 1.1 : 0.4;
    needs = true;
  }
  const themeObserver = new MutationObserver(applyPalette);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  const target = new Float32Array(PARAMS);
  const current = new Float32Array(PARAMS);
  const tA = new Float32Array(PARAMS);
  const tB = new Float32Array(PARAMS);

  // ---------- Vùng 3D ----------
  let W = 1, H = 1, k = 1, lensApplied = NaN;
  function setLens(lens: number) {
    if (Math.abs(lens - lensApplied) < 1e-3) return;
    lensApplied = lens;
    // Desktop: vùng 3D ở bên phải (lens 1) hoặc bên trái (lens -1). Điện thoại: luôn ở phần trên.
    if (mobile) camera.setViewOffset(W, H, 0, H * 0.24, W, H);
    else camera.setViewOffset(W, H, -W * 0.22 * lens, 0, W, H);
    camera.updateProjectionMatrix();
  }
  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    lensApplied = NaN;
    setLens(current[GI.lens] || 1);
    const pxPerUnit = H / (2 * REF_DIST * Math.tan((FOV * Math.PI) / 360));
    const zoneW = mobile ? W * 0.86 : W * 0.44, zoneH = mobile ? H * 0.27 : H * 0.62;
    // Laptop mở nắp rộng ~3.7, cao ~3.3 đơn vị: co cho vừa vùng.
    k = Math.min(zoneW / (4.4 * pxPerUnit), zoneH / (3.6 * pxPerUnit));
    ringMesh.scale.setScalar(k);
  }

  let pointerX = 0, pointerY = 0, px = 0, py = 0;
  const onPointer = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    pointerX = (e.clientX / W) * 2 - 1;
    pointerY = (e.clientY / H) * 2 - 1;
  };

  const v = new Vector3(), v2 = new Vector3(), fwd = new Vector3(), end = new Vector3(), ray = new Vector3();
  const g = (key: (typeof G)[number]) => current[GI[key]]!;
  const look = new Vector3();

  /** Khung chữ nhật (px) mà màn hình của thiết bị chiếm trên trang. */
  function screenRect(d: Device) {
    const m = d.screen.a;
    m.updateWorldMatrix(true, false);
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as const) {
      v.set((sx * d.w) / 2, (sy * d.h) / 2, 0);
      m.localToWorld(v);
      v.project(camera);
      if (v.z > 1) return null;
      const X = (v.x * 0.5 + 0.5) * W, Y = (-v.y * 0.5 + 0.5) * H;
      x0 = Math.min(x0, X); y0 = Math.min(y0, Y); x1 = Math.max(x1, X); y1 = Math.max(y1, Y);
    }
    return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  }

  function setMap(m: MeshBasicMaterial, t: Texture | null) {
    if (m.map === t) return;
    m.map = t;
    m.color.set(t ? 0xffffff : 0x0a0a0d);
    m.needsUpdate = true;
  }

  function apply(time: number, dt: number) {
    const idle = lite ? 0 : 1;
    setLens(g("lens"));
    camera.position.set(g("camX") + px * 0.4 * idle, g("camY") - py * 0.3 * idle, g("camZ"));
    look.set(g("lookX"), g("lookY"), g("lookZ"));
    camera.lookAt(look);
    camera.updateMatrixWorld();

    const shake = g("shake");
    const buzz = shake * (Math.sin(time * 2.2) > 0.55 ? 1 : 0);
    devices.forEach((d, i) => {
      const o = G.length + i * STRIDE;
      const c = current;
      const op = Math.max(0, Math.min(1, c[o + DK.op]!));
      d.root.visible = op > 0.01;
      // Vị trí so với tâm cảnh được nhân theo cỡ vùng (k) để bố cục giữ nguyên trên mọi màn hình.
      d.root.position.set(look.x + (c[o + DK.x]! - look.x) * k, look.y + (c[o + DK.y]! - look.y) * k + Math.sin(time * 0.7 + i) * 0.05 * idle, c[o + DK.z]!);
      const jitter = i === 1 ? Math.sin(time * 48) * 0.035 * buzz : 0;
      d.root.rotation.set(c[o + DK.rx]!, c[o + DK.ry]! + Math.sin(time * 0.35 + i) * 0.04 * idle, c[o + DK.rz]! + jitter);
      d.root.scale.setScalar(Math.max(0.001, c[o + DK.s]! * k));
      if (d.lid) d.lid.rotation.x = Math.PI / 2 - Math.max(0, Math.min(1, c[o + DK.lid]!)) * (Math.PI / 2 + 0.22);
      for (const m of d.bodyMats) { m.opacity = op; m.depthWrite = op > 0.6; }
      d.edgeMat.opacity = 0.45 * op;
      // Màn hình: đổi ảnh bằng cách mờ chéo (lớp b hiện dần rồi thay lớp a).
      const s = d.screen;
      const want = Math.round(c[o + DK.scr]!);
      if (want !== s.cur && want !== s.next) { s.next = want; s.fade = 0; }
      if (s.next >= 0 && texFor(s.next)) {
        if (s.cur < 0) { s.cur = s.next; s.next = -1; }
        else {
          s.fade = Math.min(1, s.fade + dt / 0.35);
          if (s.fade >= 1) { s.cur = s.next; s.next = -1; s.fade = 0; }
        }
      }
      setMap(s.a.material, s.cur >= 0 ? texFor(s.cur) : null);
      const tb = s.next >= 0 ? texFor(s.next) : null;
      if (tb) setMap(s.b.material, tb);
      s.a.material.opacity = op;
      s.b.material.opacity = tb ? op * s.fade : 0;
    });
    // Nạp trước ảnh mà các thiết bị sắp cần (kể cả đang ẩn).
    for (let i = 0; i < devices.length; i++) texFor(Math.round(target[G.length + i * STRIDE + DK.scr]!));

    // Lớp ảnh nền: từ khung màn hình thiết bị nở ra toàn trang.
    const back = Math.max(0, Math.min(1, g("back")));
    const zoomImg = Math.round(g("zoomImg"));
    if (back > 0.005 && zoomImg >= 0) {
      if (layerSrc !== zoomImg) { layerSrc = zoomImg; layerImg.src = `/story/${SCREENS[zoomImg]}.svg`; }
      const zt = Math.max(0, Math.min(1, g("zoom")));
      const from = devices[Math.round(g("zoomFrom"))];
      const r = from && zt < 0.999 ? screenRect(from) : null;
      const e = zt * zt * (3 - 2 * zt);
      const R = r ?? { x: 0, y: 0, w: W, h: H };
      const x = R.x * (1 - e), y = R.y * (1 - e), w = R.w + (W - R.w) * e, h = R.h + (H - R.h) * e;
      layer.style.cssText = `display:block;left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;width:${w.toFixed(1)}px;height:${h.toFixed(1)}px;opacity:${back.toFixed(3)};border-radius:${((1 - e) * 10).toFixed(1)}px`;
      layerShade.style.opacity = (e * 0.9).toFixed(3);
    } else if (layer.style.display !== "none") {
      layer.style.display = "none";
    }

    // Sợi chỉ: vẽ tới `draw`, đầu kim phát sáng.
    const draw = Math.max(0.0005, Math.min(1, g("draw")));
    thread.geometry.setDrawRange(0, Math.floor(draw * TUBE_SEG) * RADIAL * 6);
    curve.getPointAt(draw, v);
    tip.position.copy(v); tipCore.position.copy(v);
    tip.scale.setScalar(0.9 + Math.sin(time * 3) * 0.1);

    const bead = Math.round(g("bead"));
    beads.forEach((b, kk) => {
      const on = kk <= bead && bead >= 0;
      b.scale.setScalar(kk === bead ? 1.5 + Math.sin(time * 3) * 0.1 : on ? 1.1 : 0.75);
      goldMats[kk]!.emissiveIntensity = on ? (kk === bead ? 0.6 : 0.2) : 0;
      goldMats[kk]!.opacity = on ? 1 : 0.45;
    });

    const ring = Math.max(0, Math.min(1, g("ring")));
    ringMesh.visible = ring > 0.01;
    ringMesh.geometry.setDrawRange(0, Math.floor(ring * 300) * RADIAL * 6);

    // Màn hình chat trên điện thoại bay tới đúng khung form trên trang và hoá thành form.
    const morphT = g("morph");
    const phone = devices[1]!;
    morph.visible = morphT > 0.01 && morphT < 0.999 && phone.root.visible;
    if (morph.visible) {
      phone.screen.a.getWorldPosition(v);
      const s0 = phone.root.scale.x;
      const startW = phone.w * s0, startH = phone.h * s0;
      camera.getWorldDirection(fwd);
      const D = v2.copy(v).sub(camera.position).dot(fwd);
      const el = document.querySelector<HTMLElement>("[data-morph-target]");
      let endW = startW, endH = startH;
      end.copy(v);
      if (el) {
        const r = el.getBoundingClientRect();
        ray.set(((r.left + r.width / 2) / W) * 2 - 1, -((r.top + r.height / 2) / H) * 2 + 1, 0.5).unproject(camera).sub(camera.position).normalize();
        end.copy(camera.position).addScaledVector(ray, D / ray.dot(fwd));
        const viewHAtD = 2 * D * Math.tan((FOV * Math.PI) / 360);
        endW = (r.width / H) * viewHAtD;
        endH = (r.height / H) * viewHAtD;
      }
      const t = morphT * morphT * (3 - 2 * morphT);
      morph.position.lerpVectors(v, end, t);
      morph.quaternion.copy(camera.quaternion);
      morph.scale.set(startW + (endW - startW) * t, startH + (endH - startH) * t, 1);
      morphMat.opacity = morphT < 0.7 ? 0.85 : Math.max(0, 1 - (morphT - 0.7) / 0.3) * 0.85;
    }

    dust.material.opacity = Math.min(1, g("dust") * 0.45);
    dust.position.y = Math.sin(time * 0.15) * 0.3;
    canvas.style.opacity = String(Math.max(0, Math.min(1, g("fade"))));
  }

  let raf = 0, last = performance.now(), first = true, lastDraw = 0;
  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    direct(store.state, store.audit, store.morph, u, tA, tB, target);
    const kk = first ? 1 : 1 - Math.exp(-dt * 4);
    // Zoom bám sát cuộn hơn để ảnh nở ra đúng theo tay người xem.
    const kz = first ? 1 : 1 - Math.exp(-dt * 10);
    first = false;
    let moved = 0;
    for (let i = 0; i < PARAMS; i++) {
      if (DISCRETE.has(i)) { if (current[i] !== target[i]) { current[i] = target[i]!; moved = 1; } continue; }
      const d = target[i]! - current[i]!;
      current[i] = current[i]! + d * (i === GI.zoom || i === GI.back ? kz : kk);
      if (Math.abs(d) > moved) moved = Math.abs(d);
    }
    const pMoved = Math.abs(pointerX - px) > 1e-3 || Math.abs(pointerY - py) > 1e-3;
    px += (pointerX - px) * (1 - Math.exp(-dt * 3));
    py += (pointerY - py) * (1 - Math.exp(-dt * 3));
    // Chỉ vẽ tối đa tốc độ khi đang tương tác; khi đứng yên hạ còn ~15fps trên desktop (mobile nghỉ hẳn) để giảm tải GPU.
    const fading = devices.some((d) => d.screen.next >= 0);
    const active = moved > 1e-4 || pMoved || needs || fading || g("shake") > 0.01;
    const idleDue = !lite && now - lastDraw >= 66;
    if (active || idleDue) {
      apply(now / 1000, dt);
      renderer.render(scene, camera);
      lastDraw = now;
      needs = false;
      if (active) adapt(dt);
    } else slow = fast = 0;
  }
  // Đo thời gian giữa các khung hình đang vẽ liên tục: chậm (> 26ms) suốt ~0,35s → hạ độ phân giải 20%;
  // nhanh (< 14ms) suốt ~3s → nâng lại.
  let slow = 0, fast = 0;
  function adapt(dt: number) {
    if (dt <= 0 || dt > 0.1) return;
    if (dt > 0.026) { slow += dt; fast = 0; } else if (dt < 0.014) { fast += dt; slow = 0; } else { slow = fast = 0; }
    let next = pr;
    if (slow > 0.35 && pr > minPR) next = Math.max(minPR, pr * 0.8);
    else if (fast > 3 && pr < maxPR) next = Math.min(maxPR, pr * 1.15);
    if (next !== pr) {
      pr = next; slow = fast = 0;
      renderer.setPixelRatio(pr);
      renderer.setSize(W, H, false);
      needs = true;
    }
  }
  const onVisibility = () => {
    cancelAnimationFrame(raf);
    if (!document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); }
  };
  const onResize = () => { resize(); needs = true; };

  resize();
  applyPalette();
  window.addEventListener("resize", onResize);
  window.addEventListener("pointermove", onPointer, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);
  raf = requestAnimationFrame(frame);

  return {
    dispose() {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
      themeObserver.disconnect();
      layer.remove();
      glowTex.dispose();
      envTex.dispose();
      pmrem.dispose();
      texCache.forEach((t) => t.dispose());
      scene.traverse((o: Object3D) => {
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

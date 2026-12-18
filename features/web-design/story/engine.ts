// Lớp 3D của câu chuyện. Chỉ nạp bằng dynamic import (StoryStage) khi trình duyệt đủ điều kiện,
// nên three.js không nằm trong JS ban đầu của trang.
//
// Bố cục: 3D luôn nằm trong vùng riêng (desktop: nửa phải; điện thoại: phần trên), chữ nằm vùng còn lại.
// Dùng lệch ống kính (setViewOffset) để dời vùng 3D mà không làm méo phối cảnh.
import {
  AdditiveBlending, AmbientLight, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CatmullRomCurve3, DirectionalLight,
  DoubleSide, EdgesGeometry, ExtrudeGeometry, Group, LatheGeometry, LineBasicMaterial, LineSegments, Matrix4, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, Object3D, PerspectiveCamera, PMREMGenerator, Points, PointsMaterial, Scene, Shape, ShapeGeometry,
  SphereGeometry, SRGBColorSpace, Sprite, SpriteMaterial, TorusGeometry, TubeGeometry, Vector2, Vector3, WebGLRenderer, WireframeGeometry,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { BEAD_X, G, GI, PARAMS, PARTS, PIXEL_POS, PIXEL_SIZE, PI_, STRIDE, THREAD_Y, anchor, direct, type PartDef } from "./director";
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

// ---------- Hình học logo chuông PKD (dựng lại bằng hình khối, không dùng ảnh) ----------
const BELL_PROFILE: [number, number][] = [
  [0, 1.75], [0.45, 1.72], [0.9, 1.55], [1.2, 1.2], [1.35, 0.7], [1.42, 0.1], [1.55, -0.5], [1.8, -0.95], [2.05, -1.15],
  [1.95, -1.15], [1.7, -0.98], [1.46, -0.55], [1.33, 0.1], [1.26, 0.68], [1.12, 1.12], [0.85, 1.42], [0.42, 1.57], [0, 1.6],
];
const ITALIC = new Matrix4().set(1, 0.24, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
function letterShape(ch: "P" | "K") {
  const s = new Shape();
  if (ch === "P") {
    s.moveTo(0, 0); s.lineTo(0.3, 0); s.lineTo(0.3, 0.48); s.lineTo(0.68, 0.48);
    s.quadraticCurveTo(1.06, 0.48, 1.06, 0.89); s.quadraticCurveTo(1.06, 1.3, 0.68, 1.3); s.lineTo(0, 1.3); s.lineTo(0, 0);
    const hole = new Shape();
    hole.moveTo(0.3, 0.74); hole.lineTo(0.3, 1.04); hole.lineTo(0.66, 1.04);
    hole.quadraticCurveTo(0.78, 1.04, 0.78, 0.89); hole.quadraticCurveTo(0.78, 0.74, 0.66, 0.74); hole.lineTo(0.3, 0.74);
    s.holes.push(hole);
  } else {
    const pts: [number, number][] = [[0, 0], [0.3, 0], [0.3, 0.5], [0.42, 0.62], [0.82, 0], [1.18, 0], [0.62, 0.84], [1.12, 1.3], [0.76, 1.3], [0.3, 0.86], [0.3, 1.3], [0, 1.3]];
    s.moveTo(...pts[0]!);
    for (const p of pts.slice(1)) s.lineTo(...p);
    s.lineTo(...pts[0]!);
  }
  return s;
}
function letterGeo(ch: "P" | "K") {
  const g = new ExtrudeGeometry(letterShape(ch), { depth: 0.2, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.03, bevelSegments: 2, curveSegments: 10 });
  g.applyMatrix4(ITALIC);
  g.translate(0, 0, -0.1);
  return g;
}

/** Hình học + vị trí gốc của từng bộ phận. `lo` = bản thưa để vẽ khung dây. */
function partGeometry(def: PartDef): { hi: BufferGeometry; lo: BufferGeometry | null; pos: [number, number, number]; rot?: [number, number, number] } {
  switch (def.id) {
    case "bell": {
      const prof = BELL_PROFILE.map(([r, y]) => new Vector2(r, y));
      return { hi: new LatheGeometry(prof, 72), lo: new LatheGeometry(prof.filter((_, i) => i % 2 === 0), 14), pos: [0, 0, 0] };
    }
    case "rim": return { hi: new TorusGeometry(2.0, 0.075, 12, 96), lo: new TorusGeometry(2.0, 0.075, 3, 24), pos: [0, -1.15, 0], rot: [Math.PI / 2, 0, 0] };
    case "handle": return { hi: new TorusGeometry(0.32, 0.09, 14, 40), lo: new TorusGeometry(0.32, 0.09, 4, 12), pos: [0, 2.05, 0] };
    case "orbit": return { hi: new TorusGeometry(2.55, 0.08, 12, 128), lo: new TorusGeometry(2.55, 0.08, 3, 32), pos: [0, -0.3, 0], rot: [Math.PI / 2 - 0.32, 0, -0.22] };
    case "clapper": return { hi: new SphereGeometry(0.36, 32, 20), lo: new SphereGeometry(0.36, 8, 6), pos: [0, -1.52, 0] };
    case "P": return { hi: letterGeo("P"), lo: null, pos: [-1.3, -0.3, 1.6] };
    case "K": return { hi: letterGeo("K"), lo: null, pos: [0.02, -0.3, 1.6] };
    default: {
      const k = ["px1", "px2", "px3"].indexOf(def.id);
      const s = PIXEL_SIZE[k]!;
      return { hi: new BoxGeometry(s, s, s * 0.6), lo: null, pos: PIXEL_POS[k]! };
    }
  }
}

// Màu lấy từ token CSS hiện hành (dark/light), không khai báo màu mới.
function readPalette() {
  const cs = getComputedStyle(document.documentElement);
  const pick = (n: string, f: string) => {
    const v = cs.getPropertyValue(n).trim();
    return /^#[0-9a-f]{6}$/i.test(v) ? v : f;
  };
  return {
    accent: pick("--color-accent", "#e9be57"), accentHover: pick("--color-accent-hover", "#f2ce72"),
    light: document.documentElement.dataset.theme === "light",
  };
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

type Part = { def: PartDef; root: Group; mesh: Mesh<BufferGeometry, MeshStandardMaterial>; wire: LineSegments<BufferGeometry, LineBasicMaterial>; seed: number; base: [number, number, number] };

export function mountStory(canvas: HTMLCanvasElement, opts: { mobile: boolean }): StoryHandle {
  const { mobile } = opts;
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: !mobile, powerPreference: mobile ? "low-power" : "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2));
  renderer.outputColorSpace = SRGBColorSpace;

  const scene = new Scene();
  // Ánh sáng môi trường (phòng studio dựng sẵn của three.js) để vàng kim loại có phản chiếu thật.
  const pmrem = new PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 200);
  const ambient = new AmbientLight(0xffffff, 0.4);
  const key = new DirectionalLight(0xffffff, 1.6);
  key.position.set(-5, 8, 10);
  scene.add(ambient, key);

  let palette = readPalette();
  let glowTex = glowTexture(palette);
  const goldMats: MeshStandardMaterial[] = [];
  const wireMats: LineBasicMaterial[] = [];
  const gold = () => {
    const m = new MeshStandardMaterial({ metalness: 1, roughness: 0.28, transparent: true, side: DoubleSide });
    goldMats.push(m);
    return m;
  };

  // ---------- Nhân vật chính: logo chuông ----------
  // pivot ở quai chuông để chuông có thể rung (cảnh Liên hệ).
  const logo = new Group();
  const pivot = new Group();
  pivot.position.y = 2.05;
  logo.add(pivot);
  const body = new Group();
  body.position.y = -2.05;
  pivot.add(body);
  scene.add(logo);

  const parts: Part[] = PARTS.map((def, i) => {
    const { hi, lo, pos, rot } = partGeometry(def);
    const mesh = new Mesh(hi, gold());
    const wm = new LineBasicMaterial({ transparent: true, depthWrite: false });
    wireMats.push(wm);
    const wire = new LineSegments(lo ? new WireframeGeometry(lo) : new EdgesGeometry(hi, 25), wm);
    const inner = new Group();
    if (rot) inner.rotation.set(...rot);
    inner.add(mesh, wire);
    const root = new Group();
    root.add(inner);
    body.add(root);
    return { def, root, mesh, wire, seed: i * 1.37, base: pos };
  });
  const clapper = parts[PI_.clapper!]!;

  // Tia quét (Tự kiểm tra / bước Kiểm tra): một vòng sáng chạy dọc thân chuông.
  const scanMat = new MeshBasicMaterial({ transparent: true, blending: AdditiveBlending, depthWrite: false });
  const scanRing = new Mesh(new TorusGeometry(1.6, 0.018, 6, 96), scanMat);
  scanRing.rotation.x = Math.PI / 2;
  body.add(scanRing);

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
  const A5 = anchor(CHAPTERS.indexOf("process"));
  const beadMats: MeshStandardMaterial[] = [];
  const beads = BEAD_X.map((bx) => {
    const m = gold();
    beadMats.push(m);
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
  // Vòng cam kết co giãn theo cỡ logo (k) để luôn ôm sát logo, không tràn khỏi màn hình.
  const ringMesh = new Mesh(new TubeGeometry(ringCurve, 300, 0.03, RADIAL, true), threadMat);
  ringMesh.position.set(A6.x, A6.y, 0);
  scene.add(ringMesh);

  // ---------- Quả chuông hoá thành form ----------
  const morphMat = new MeshBasicMaterial({ transparent: true, depthWrite: false, depthTest: false });
  const morph = new Mesh(new ShapeGeometry(roundedRect(1, 1, 0.05), 6), morphMat);
  morph.renderOrder = 10;
  scene.add(morph);

  // ---------- Bụi sáng ----------
  const count = mobile ? 240 : 800;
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
    for (const m of wireMats) m.color.set(palette.light ? palette.accent : palette.accentHover);
    glowTex.dispose();
    glowTex = glowTexture(palette);
    tipMat.map = glowTex;
    tipMat.needsUpdate = true;
    threadMat.color.set(palette.accent);
    morphMat.color.set(palette.accent);
    scanMat.color.set(palette.accentHover);
    dust.material.color.set(palette.light ? palette.accent : palette.accentHover);
    ambient.intensity = palette.light ? 1.2 : 0.4;
  }
  const themeObserver = new MutationObserver(applyPalette);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  // ---------- Vùng 3D ----------
  let W = 1, H = 1, k = 1;
  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    // Desktop: tâm vùng 3D ở 72% bề ngang (chữ chiếm bên trái). Điện thoại: tâm ở ~28% chiều cao (chữ ở dưới).
    if (mobile) camera.setViewOffset(W, H, 0, H * 0.24, W, H);
    else camera.setViewOffset(W, H, -W * 0.22, 0, W, H);
    camera.updateProjectionMatrix();
    const pxPerUnit = H / (2 * REF_DIST * Math.tan((FOV * Math.PI) / 360));
    const zoneW = mobile ? W * 0.86 : W * 0.44, zoneH = mobile ? H * 0.27 : H * 0.62;
    // Logo rộng ~5.2, cao ~4.6 đơn vị: co cho vừa vùng.
    k = Math.min(zoneW / (5.2 * pxPerUnit), zoneH / (4.6 * pxPerUnit));
    ringMesh.scale.setScalar(k);
  }

  const target = new Float32Array(PARAMS);
  const current = new Float32Array(PARAMS);
  const tA = new Float32Array(PARAMS);
  const tB = new Float32Array(PARAMS);
  const DISCRETE = new Set<number>([GI.hl, GI.bead]);

  let pointerX = 0, pointerY = 0, px = 0, py = 0;
  const onPointer = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    pointerX = (e.clientX / W) * 2 - 1;
    pointerY = (e.clientY / H) * 2 - 1;
  };

  const v = new Vector3(), v2 = new Vector3(), fwd = new Vector3(), end = new Vector3(), ray = new Vector3();
  const g = (key: (typeof G)[number]) => current[GI[key]]!;

  function apply(time: number) {
    const idle = mobile ? 0 : 1;
    camera.position.set(g("camX") + px * 0.5 * idle, g("camY") - py * 0.35 * idle, g("camZ"));
    camera.lookAt(g("lookX"), g("lookY"), g("lookZ"));

    logo.position.set(g("siteX"), g("siteY") + Math.sin(time * 0.6) * 0.06 * idle, g("siteZ"));
    logo.rotation.set(g("siteRx"), g("siteRy") + Math.sin(time * 0.3) * 0.05 * idle, g("siteRz"));
    logo.scale.setScalar(g("siteS") * k);
    const swing = g("swing");
    pivot.rotation.z = Math.sin(time * 6.5) * 0.14 * swing * (0.6 + 0.4 * Math.sin(time * 0.9));

    const wire = g("wire"), glow = g("glow"), hl = Math.round(g("hl")), morphT = g("morph");
    const pulse = 0.5 + 0.5 * Math.sin(time * 4);
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i]!;
      const o = G.length + i * STRIDE;
      const c = current;
      const bob = p.def.kind === "pixel" ? Math.sin(time * 1.2 + p.seed) * 0.05 * idle : 0;
      p.root.position.set(p.base[0] + c[o]!, p.base[1] + c[o + 1]! + bob, p.base[2] + c[o + 2]!);
      p.root.rotation.set(c[o + 3]!, c[o + 4]!, c[o + 5]!);
      p.root.scale.set(Math.max(0.001, c[o + 6]!), Math.max(0.001, c[o + 7]!), Math.max(0.001, Math.min(c[o + 6]!, c[o + 7]!, 1.4)));
      const fill = Math.max(0, Math.min(1, c[o + 8]!));
      const lit = i === hl;
      const m = p.mesh.material;
      m.opacity = fill;
      m.depthWrite = fill > 0.6;
      p.mesh.visible = fill > 0.01 && !(p === clapper && morphT > 0.02 && morphT < 0.999);
      m.emissiveIntensity = (p === clapper ? glow * 0.35 : 0) + (lit ? 0.12 + pulse * 0.2 : 0);
      p.wire.material.opacity = (lit ? 0.5 + pulse * 0.5 : Math.min(1, wire * 0.85 + (1 - fill) * 0.12)) * Math.min(1, c[o + 6]! / 0.3);
    }
    const scan = g("scan");
    scanRing.visible = scan > 0.01;
    const sy = Math.sin(time * 1.5);
    scanRing.position.y = 0.3 + sy * 1.3;
    scanRing.scale.setScalar(1.05 - sy * 0.22);
    scanMat.opacity = scan;

    // Sợi chỉ: vẽ tới `draw`, đầu kim phát sáng.
    const draw = Math.max(0.0005, Math.min(1, g("draw")));
    thread.geometry.setDrawRange(0, Math.floor(draw * TUBE_SEG) * RADIAL * 6);
    curve.getPointAt(draw, v);
    tip.position.copy(v); tipCore.position.copy(v);
    tip.scale.setScalar(0.9 + Math.sin(time * 3) * 0.1);

    // Hạt quy trình: sáng dần tới bước hiện tại.
    const bead = Math.round(g("bead"));
    beads.forEach((b, kk) => {
      const on = kk <= bead && bead >= 0;
      b.scale.setScalar(kk === bead ? 1.5 + Math.sin(time * 3) * 0.1 : on ? 1.1 : 0.75);
      beadMats[kk]!.emissiveIntensity = on ? (kk === bead ? 0.6 : 0.2) : 0;
      beadMats[kk]!.opacity = on ? 1 : 0.45;
    });

    // Vòng cam kết khép dần.
    const ring = Math.max(0, Math.min(1, g("ring")));
    ringMesh.visible = ring > 0.01;
    ringMesh.geometry.setDrawRange(0, Math.floor(ring * 300) * RADIAL * 6);

    // Quả chuông bay tới đúng khung form trên trang và hoá thành form.
    morph.visible = morphT > 0.01 && morphT < 0.999;
    if (morph.visible) {
      clapper.mesh.getWorldPosition(v);
      const startS = 0.72 * logo.scale.x;
      camera.getWorldDirection(fwd);
      const D = v2.copy(v).sub(camera.position).dot(fwd);
      const el = document.querySelector<HTMLElement>("[data-morph-target]");
      let endW = startS, endH = startS;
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
      morph.scale.set(startS + (endW - startS) * t, startS + (endH - startS) * t, 1);
      morphMat.opacity = morphT < 0.7 ? 0.9 : Math.max(0, 1 - (morphT - 0.7) / 0.3) * 0.9;
    }

    dust.material.opacity = Math.min(1, g("dust") * 0.45);
    dust.position.y = Math.sin(time * 0.15) * 0.3;
    canvas.style.opacity = String(Math.max(0, Math.min(1, g("fade"))));
  }

  let raf = 0, last = performance.now(), first = true, needs = true;
  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    direct(store.state, store.audit, store.morph, u, tA, tB, target);
    const kk = first ? 1 : 1 - Math.exp(-dt * 4);
    first = false;
    let moved = 0;
    for (let i = 0; i < PARAMS; i++) {
      if (DISCRETE.has(i)) { current[i] = target[i]!; continue; }
      const d = target[i]! - current[i]!;
      current[i] = current[i]! + d * kk;
      if (Math.abs(d) > moved) moved = Math.abs(d);
    }
    px += (pointerX - px) * (1 - Math.exp(-dt * 3));
    py += (pointerY - py) * (1 - Math.exp(-dt * 3));
    // Điện thoại: chỉ vẽ khi có thay đổi (tiết kiệm pin), trừ lúc chuông đang rung / đang quét.
    if (!mobile || moved > 1e-4 || needs || g("swing") > 0.01 || g("scan") > 0.01) {
      apply(now / 1000);
      renderer.render(scene, camera);
      needs = false;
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
      glowTex.dispose();
      envTex.dispose();
      pmrem.dispose();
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

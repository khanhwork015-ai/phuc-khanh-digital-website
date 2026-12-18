// Lớp 3D của câu chuyện. Chỉ nạp bằng dynamic import (StoryStage) khi trình duyệt đủ điều kiện,
// nên three.js không nằm trong JS ban đầu của trang.
import {
  AdditiveBlending, AmbientLight, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CatmullRomCurve3, Color,
  DirectionalLight, EdgesGeometry, ExtrudeGeometry, Group, LineBasicMaterial, LineCurve3, LineSegments, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, Object3D, PerspectiveCamera, PlaneGeometry, PointLight, Points, PointsMaterial, Scene, Shape, ShapeGeometry,
  SphereGeometry, SRGBColorSpace, Sprite, SpriteMaterial, TorusGeometry, TubeGeometry, Vector3, WebGLRenderer,
} from "three";
import { BEAD_X, BI, BLOCKS, G, GI, PARAMS, SERVICE_OFFSETS, STRIDE, THREAD_Y, anchor, direct, type BlockDef } from "./director";
import { threadPath } from "./thread";
import { CHAPTERS, store } from "./timeline";

export type StoryHandle = { dispose: () => void };

const FOV = 32;
const TUBE_SEG = 1400;
const RADIAL = 6;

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

// Màu lấy từ token CSS hiện hành (dark/light), không khai báo màu mới.
function readPalette() {
  const cs = getComputedStyle(document.documentElement);
  const pick = (n: string, f: string) => {
    const v = cs.getPropertyValue(n).trim();
    return /^#[0-9a-f]{6}$/i.test(v) ? v : f;
  };
  const canvas = pick("--color-canvas", "#09090b");
  return {
    canvas, surface: pick("--color-surface", canvas), elevated: pick("--color-elevated", canvas), fg: pick("--color-fg", "#fafafa"),
    fg2: pick("--color-fg-2", "#a1a1aa"), fg3: pick("--color-fg-3", "#8e8e98"), accent: pick("--color-accent", "#e9be57"),
    accentHover: pick("--color-accent-hover", "#f2ce72"), light: document.documentElement.dataset.theme === "light",
  };
}
type Palette = ReturnType<typeof readPalette>;

function paint(kind: "media" | "card" | "glow", p: Palette) {
  const c = document.createElement("canvas");
  const g = c.getContext("2d")!;
  if (kind === "glow") {
    c.width = c.height = 128;
    const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    r.addColorStop(0, p.accentHover); r.addColorStop(0.25, p.accent); r.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  } else if (kind === "media") {
    c.width = 256; c.height = 200;
    const grd = g.createLinearGradient(0, 0, 0, 200);
    grd.addColorStop(0, p.elevated); grd.addColorStop(1, p.surface);
    g.fillStyle = grd; g.fillRect(0, 0, 256, 200);
    g.fillStyle = p.accent; g.beginPath(); g.arc(178, 62, 26, 0, Math.PI * 2); g.fill();
    g.fillStyle = p.fg3; g.globalAlpha = 0.55; g.beginPath();
    g.moveTo(0, 200); g.lineTo(70, 110); g.lineTo(130, 160); g.lineTo(190, 100); g.lineTo(256, 170); g.lineTo(256, 200); g.fill();
  } else {
    c.width = 192; c.height = 112;
    g.fillStyle = p.elevated; g.fillRect(0, 0, 192, 112);
    g.fillStyle = p.accent; g.fillRect(16, 18, 22, 22);
    g.fillStyle = p.fg2; g.globalAlpha = 0.7; g.fillRect(16, 54, 120, 9);
    g.globalAlpha = 0.4; g.fillRect(16, 72, 150, 7); g.fillRect(16, 86, 96, 7);
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

type Part = { def: BlockDef; root: Group; mesh: Mesh<ExtrudeGeometry, MeshStandardMaterial>; edges: LineSegments<EdgesGeometry, LineBasicMaterial>; decal?: Mesh<PlaneGeometry, MeshBasicMaterial>; seed: number };
type Role = "frame" | "text" | "bar" | "cta" | "card" | "accent" | "doc";

export function mountStory(canvas: HTMLCanvasElement, opts: { mobile: boolean }): StoryHandle {
  const { mobile } = opts;
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: !mobile, powerPreference: mobile ? "low-power" : "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2));
  renderer.outputColorSpace = SRGBColorSpace;

  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 200);
  const ambient = new AmbientLight(0xffffff, 1.6);
  const key = new DirectionalLight(0xffffff, 1.4);
  key.position.set(-4, 8, 10);
  scene.add(ambient, key);

  let palette = readPalette();
  const textures: CanvasTexture[] = [];
  // Vật liệu theo vai trò, để đổi theme một chỗ.
  const roleMats: { role: Role; mat: MeshStandardMaterial }[] = [];
  const edgeMats: LineBasicMaterial[] = [];
  const std = (role: Role, extra: Partial<{ metalness: number; roughness: number }> = {}) => {
    const mat = new MeshStandardMaterial({ roughness: extra.roughness ?? 0.45, metalness: extra.metalness ?? 0.05, transparent: true });
    roleMats.push({ role, mat });
    return mat;
  };
  const edge = () => {
    const m = new LineBasicMaterial({ transparent: true, depthWrite: false });
    edgeMats.push(m);
    return m;
  };
  const slab = (w: number, h: number, depth: number, r: number, mat: MeshStandardMaterial) => {
    const geo = new ExtrudeGeometry(roundedRect(w, h, r), { depth, bevelEnabled: false, curveSegments: 6 });
    geo.translate(0, 0, -depth / 2);
    return new Mesh(geo, mat);
  };
  const decals: { mesh: Mesh<PlaneGeometry, MeshBasicMaterial>; kind: "media" | "card" }[] = [];
  const decal = (w: number, h: number, kind: "media" | "card") => {
    const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ transparent: true }));
    m.position.z = 0.03;
    decals.push({ mesh: m, kind });
    return m;
  };

  // ---------- Nhân vật chính: trang web ----------
  const site = new Group();
  scene.add(site);
  const glowLight = new PointLight(0xffffff, 0, 9, 1.6);
  const parts: Part[] = BLOCKS.map((def, i) => {
    const role: Role = def.kind === "media" || def.kind === "card" ? "card" : (def.kind as Role);
    const mesh = slab(def.w, def.h, def.kind === "frame" ? 0.08 : 0.05, def.kind === "frame" ? 0.22 : Math.min(0.12, def.h / 2), std(role, { metalness: def.kind === "cta" ? 0.35 : 0.05 }));
    // Vật liệu riêng cho từng khối để làm nổi (highlight) độc lập.
    mesh.material = mesh.material.clone();
    roleMats.push({ role, mat: mesh.material });
    const edges = new LineSegments(new EdgesGeometry(mesh.geometry, 30), edge());
    const root = new Group();
    root.add(mesh, edges);
    let d: Part["decal"];
    if (def.kind === "media" || def.kind === "card") root.add((d = decal(def.w * 0.92, def.h * 0.86, def.kind)));
    if (def.kind === "cta") root.add(glowLight);
    site.add(root);
    return { def, root, mesh, edges, decal: d, seed: i * 1.37 };
  });

  // Tia quét (chương tự kiểm tra / kiểm tra trong quy trình).
  const scanMat = new MeshBasicMaterial({ transparent: true, blending: AdditiveBlending, depthWrite: false });
  const scanLine = new Mesh(new PlaneGeometry(6.6, 0.05), scanMat);
  scanLine.position.z = 0.45;
  site.add(scanLine);

  // ---------- Sợi chỉ vàng ----------
  const { pts, marks } = threadPath();
  const curve = new CatmullRomCurve3(pts.map((p) => new Vector3(...p)), false, "centripetal");
  const lengths = curve.getLengths(4000);
  const total = lengths[lengths.length - 1]!;
  const uOf = (idx: number) => (lengths[Math.round((idx / (pts.length - 1)) * 4000)] ?? total) / total;
  const u = marks.map(([a, b]) => [uOf(a), uOf(b)] as [number, number]);
  const threadMat = new MeshBasicMaterial({ transparent: true, opacity: 0.95 });
  const thread = new Mesh(new TubeGeometry(curve, TUBE_SEG, mobile ? 0.05 : 0.04, RADIAL, false), threadMat);
  scene.add(thread);
  const glowTex = () => textures.find((t) => (t as CanvasTexture & { kind?: string }).kind === "glow");
  const tipMat = new SpriteMaterial({ transparent: true, blending: AdditiveBlending, depthWrite: false });
  const tip = new Sprite(tipMat);
  tip.scale.setScalar(1.1);
  const tipCore = new Mesh(new SphereGeometry(0.09, 16, 12), threadMat);
  scene.add(tip, tipCore);

  // ---------- Ba mô hình dịch vụ (chương services) ----------
  const A3 = anchor(CHAPTERS.indexOf("services"));
  const services: Group[] = [];
  const svcMats: MeshStandardMaterial[] = [];
  const branches: Mesh[] = [];
  {
    // Mô hình 2: landing page (một trang dài, một mục tiêu).
    const landing = new Group();
    const f = slab(2.6, 5.2, 0.08, 0.22, std("frame"));
    landing.add(f, new LineSegments(new EdgesGeometry(f.geometry, 30), edge()));
    const rows: [number, number, number, Role][] = [[2.1, 0.3, 2.0, "text"], [1.5, 0.3, 1.55, "text"], [1.9, 0.1, 1.15, "bar"], [1.2, 0.36, 0.6, "cta"]];
    for (const [w, h, y, r] of rows) { const m = slab(w, h, 0.05, 0.12, std(r, { metalness: r === "cta" ? 0.35 : 0.05 })); m.position.set(r === "cta" ? -0.35 : 0, y, 0.06); landing.add(m); }
    const media = slab(2.1, 1.6, 0.05, 0.12, std("card")); media.position.set(0, -0.7, 0.06); media.add(decal(1.95, 1.45, "media")); landing.add(media);
    const foot = slab(2.1, 0.12, 0.05, 0.06, std("bar")); foot.position.set(0, -2.25, 0.06); landing.add(foot);
    // Mô hình 3: website giới thiệu sản phẩm (danh mục dạng lưới).
    const catalog = new Group();
    const f3 = slab(6, 4.2, 0.08, 0.22, std("frame"));
    catalog.add(f3, new LineSegments(new EdgesGeometry(f3.geometry, 30), edge()));
    const nav = slab(5.4, 0.22, 0.05, 0.1, std("bar")); nav.position.set(0, 1.6, 0.06); catalog.add(nav);
    for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
      const tile = slab(1.6, 1.35, 0.05, 0.12, std("card"));
      tile.position.set(-1.85 + c * 1.85, 0.55 - r * 1.6, 0.06 + (r + c) * 0.02);
      tile.add(decal(1.45, 1.2, (r + c) % 2 ? "card" : "media"));
      catalog.add(tile);
    }
    services.push(new Group(), landing, catalog);
    services.forEach((g, k) => {
      if (k > 0) scene.add(g);
      const x = A3.x + SERVICE_OFFSETS[k]!;
      const tube = new Mesh(new TubeGeometry(new LineCurve3(new Vector3(x, A3.y + THREAD_Y - 0.15, -0.6), new Vector3(x, A3.y - 1.9, -0.1)), 8, 0.025, RADIAL), threadMat);
      branches.push(tube);
      scene.add(tube);
    });
    services.forEach((g) => g.traverse((o) => { const m = (o as Mesh).material as MeshStandardMaterial | undefined; if (m && "roughness" in m) svcMats.push(m); }));
  }

  // ---------- Đạo cụ: chìa khoá (quyền quản trị), tài liệu, hạt quy trình, vòng cam kết ----------
  const A4 = anchor(CHAPTERS.indexOf("deliverables"));
  const keyGroup = new Group();
  {
    const km = std("accent", { metalness: 0.6, roughness: 0.3 });
    const ring = new Mesh(new TorusGeometry(0.38, 0.1, 12, 32), km);
    const shaft = new Mesh(new BoxGeometry(1.3, 0.14, 0.1), km); shaft.position.x = 1.0;
    const t1 = new Mesh(new BoxGeometry(0.12, 0.3, 0.1), km); t1.position.set(1.45, -0.2, 0);
    const t2 = new Mesh(new BoxGeometry(0.12, 0.22, 0.1), km); t2.position.set(1.2, -0.16, 0);
    keyGroup.add(ring, shaft, t1, t2);
    scene.add(keyGroup);
  }
  const docsGroup = new Group();
  for (let k = 0; k < 3; k++) {
    const d = slab(1.3, 1.7, 0.03, 0.08, std("doc"));
    d.position.set(k * 0.12, -k * 0.1, -k * 0.08);
    d.rotation.z = -0.08 + k * 0.06;
    if (k === 0) d.add(decal(1.1, 1.4, "card"));
    docsGroup.add(d);
  }
  scene.add(docsGroup);

  const A5 = anchor(CHAPTERS.indexOf("process"));
  const beadMats: MeshStandardMaterial[] = [];
  const beads = BEAD_X.map((bx) => {
    const m = std("accent", { metalness: 0.5, roughness: 0.3 });
    m.emissive = new Color();
    beadMats.push(m);
    const b = new Mesh(new SphereGeometry(0.24, 24, 16), m);
    b.position.set(A5.x + bx, A5.y + THREAD_Y, 0);
    scene.add(b);
    return b;
  });

  const A6 = anchor(CHAPTERS.indexOf("trust"));
  const ringCurve = new CatmullRomCurve3(Array.from({ length: 48 }, (_, k) => {
    const a = Math.PI / 2 - (k / 48) * Math.PI * 2;
    return new Vector3(A6.x + Math.cos(a) * 2.6, A6.y + Math.sin(a) * 3.2, -0.5 + Math.sin(a * 2) * 0.3);
  }), true);
  const ringMesh = new Mesh(new TubeGeometry(ringCurve, 300, 0.035, RADIAL, true), threadMat);
  scene.add(ringMesh);

  // ---------- Nút liên hệ hoá thành form ----------
  const morphMat = new MeshBasicMaterial({ transparent: true, depthWrite: false, depthTest: false });
  const morph = new Mesh(new ShapeGeometry(roundedRect(1, 1, 0.06), 6), morphMat);
  morph.renderOrder = 10;
  scene.add(morph);

  // ---------- Bụi sáng ----------
  const count = mobile ? 260 : 900;
  const span = anchor(CHAPTERS.length - 1).x + 30;
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = Math.random() * span - 15;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 16;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 12 - 2;
  }
  const dustGeo = new BufferGeometry();
  dustGeo.setAttribute("position", new BufferAttribute(pos, 3));
  const dust = new Points(dustGeo, new PointsMaterial({ size: mobile ? 0.06 : 0.045, transparent: true, depthWrite: false }));
  scene.add(dust);

  function applyPalette() {
    palette = readPalette();
    const col: Record<Role, string> = { frame: palette.surface, text: palette.fg, bar: palette.fg3, cta: palette.accent, card: palette.elevated, accent: palette.accent, doc: palette.elevated };
    for (const { role, mat } of roleMats) {
      mat.color.set(col[role]);
      if (role === "cta" || role === "accent") mat.emissive.set(palette.accent);
    }
    for (const m of edgeMats) m.color.set(palette.accent);
    textures.splice(0).forEach((t) => t.dispose());
    const media = paint("media", palette), card = paint("card", palette), glow = paint("glow", palette);
    (glow as CanvasTexture & { kind?: string }).kind = "glow";
    textures.push(media, card, glow);
    for (const d of decals) { d.mesh.material.map = d.kind === "media" ? media : card; d.mesh.material.needsUpdate = true; }
    threadMat.color.set(palette.accent);
    morphMat.color.set(palette.accent);
    scanMat.color.set(palette.accent);
    tipMat.map = glowTex() ?? null;
    tipMat.needsUpdate = true;
    glowLight.color.set(palette.accent);
    dust.material.color.set(palette.light ? palette.accent : palette.accentHover);
    ambient.intensity = palette.light ? 2.2 : 1.6;
  }
  const themeObserver = new MutationObserver(applyPalette);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  // ---------- Khung nhìn ----------
  let W = 1, H = 1, k = 1;
  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    // Điện thoại: đẩy nhân vật lên nửa trên, chữ nằm nửa dưới.
    if (mobile) camera.setViewOffset(W, H, 0, H * 0.16, W, H);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
    const viewW = 2 * 14 * Math.tan((FOV * Math.PI) / 360) * camera.aspect;
    const viewH = 2 * 14 * Math.tan((FOV * Math.PI) / 360);
    // Trang web chiếm ~36% bề ngang ở giữa (desktop), ~78% (điện thoại); không cao quá màn hình.
    k = Math.min((viewW * (mobile ? 0.78 : 0.36)) / 6, (viewH * (mobile ? 0.34 : 0.5)) / 4.2);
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

  const v = new Vector3(), v2 = new Vector3(), fwd = new Vector3();
  const g = (key: (typeof G)[number]) => current[GI[key]]!;

  function apply(time: number) {
    const idle = mobile ? 0 : 1;
    camera.position.set(g("camX") + px * 0.6 * idle, g("camY") - py * 0.4 * idle, g("camZ"));
    camera.lookAt(g("lookX"), g("lookY"), g("lookZ"));

    site.position.set(g("siteX"), g("siteY") + Math.sin(time * 0.6) * 0.06 * idle, g("siteZ"));
    site.rotation.set(g("siteRx"), g("siteRy") + Math.sin(time * 0.25) * 0.03 * idle, g("siteRz"));
    site.scale.setScalar(g("siteS") * k);

    const wire = g("wire"), glow = g("glow"), hl = Math.round(g("hl")), morphT = g("morph");
    const pulse = 0.5 + 0.5 * Math.sin(time * 4);
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i]!;
      const o = G.length + i * STRIDE;
      const c = current;
      const bob = p.def.kind === "frame" ? 0 : Math.sin(time * 0.9 + p.seed) * 0.035 * idle;
      p.root.position.set(c[o]!, c[o + 1]!, c[o + 2]! + bob);
      p.root.rotation.set(c[o + 3]!, c[o + 4]!, c[o + 5]!);
      p.root.scale.set(Math.max(0.001, c[o + 6]!), Math.max(0.001, c[o + 7]!), 1);
      const fill = Math.max(0, Math.min(1, c[o + 8]!));
      const lit = i === hl;
      p.mesh.material.opacity = fill * (p.def.kind === "frame" ? 0.92 : 1);
      p.mesh.visible = fill > 0.01 && !(p.def.kind === "cta" && morphT > 0.02);
      p.mesh.material.depthWrite = fill > 0.6;
      if (p.decal) p.decal.material.opacity = fill;
      p.edges.material.opacity = (lit ? 0.6 + pulse * 0.4 : Math.min(1, wire * 0.8 + (1 - fill) * 0.15)) * (c[o + 6]! < 0.3 ? c[o + 6]! / 0.3 : 1);
      p.mesh.material.emissive.set(lit || p.def.kind === "cta" ? palette.accent : "#000000");
      p.mesh.material.emissiveIntensity = p.def.kind === "cta" ? 0.15 + glow * 0.55 : lit ? 0.15 + pulse * 0.25 : 0;
    }
    glowLight.intensity = glow * 3.2 * (1 - morphT);

    // Sợi chỉ: vẽ tới `draw`, đầu kim phát sáng.
    const draw = Math.max(0.0005, Math.min(1, g("draw")));
    thread.geometry.setDrawRange(0, Math.floor(draw * TUBE_SEG) * RADIAL * 6);
    curve.getPointAt(draw, v);
    tip.position.copy(v); tipCore.position.copy(v);
    tip.scale.setScalar(1.0 + Math.sin(time * 3) * 0.12);

    // Mô hình dịch vụ.
    const svc = g("svc"), show = g("svcShow");
    services.forEach((grp, kk) => {
      const focus = Math.max(0, 1 - Math.abs(svc - kk));
      const s = k * (0.82 + 0.18 * focus) * Math.max(0.001, show);
      branches[kk]!.visible = show > 0.05;
      if (kk === 0) return;
      grp.visible = show > 0.02;
      grp.position.set(A3.x + SERVICE_OFFSETS[kk]!, A3.y + (kk === 1 ? 0.1 : 0), -0.2 + focus * 0.6);
      grp.rotation.set(0.06, -0.25 * (kk - svc), 0);
      grp.scale.setScalar(s);
    });
    for (const m of svcMats) m.opacity = Math.min(1, show);

    // Chìa khoá + tài liệu.
    const kv = g("key"), dv = g("docs");
    keyGroup.visible = kv > 0.02;
    keyGroup.position.set(A4.x + 3.3 * k * 1.25, A4.y - 1.7, 1.2);
    keyGroup.rotation.set(0.3, time * 0.6 * idle + 0.4, -0.5);
    keyGroup.scale.setScalar(k * kv);
    docsGroup.visible = dv > 0.02;
    docsGroup.position.set(A4.x - 3.4 * k * 1.25, A4.y - 1.2, 0.9);
    docsGroup.rotation.set(0.1, 0.4, 0.06);
    docsGroup.scale.setScalar(k * dv);

    // Hạt quy trình: sáng dần tới bước hiện tại.
    const bead = Math.round(g("bead"));
    beads.forEach((b, kk) => {
      const on = kk <= bead && bead >= 0;
      b.scale.setScalar(kk === bead ? 1.5 + Math.sin(time * 3) * 0.1 : on ? 1.1 : 0.8);
      beadMats[kk]!.emissiveIntensity = on ? (kk === bead ? 1.2 : 0.5) : 0;
      beadMats[kk]!.opacity = on ? 1 : 0.5;
    });

    // Vòng cam kết khép dần.
    const ring = Math.max(0, Math.min(1, g("ring")));
    ringMesh.visible = ring > 0.01;
    ringMesh.geometry.setDrawRange(0, Math.floor(ring * 300) * RADIAL * 6);

    // Nút liên hệ hoá thành form: bay từ vị trí nút 3D tới đúng khung form trên trang.
    morph.visible = morphT > 0.01 && morphT < 0.999;
    if (morph.visible) {
      const cta = parts[BI.cta!]!;
      cta.root.getWorldPosition(v);
      const startW = cta.def.w * cta.root.scale.x * site.scale.x, startH = cta.def.h * cta.root.scale.y * site.scale.y;
      camera.getWorldDirection(fwd);
      const D = v2.copy(v).sub(camera.position).dot(fwd);
      const el = document.querySelector<HTMLElement>("[data-morph-target]");
      let endW = startW, endH = startH;
      const end = v.clone();
      if (el) {
        const r = el.getBoundingClientRect();
        const ndc = new Vector3(((r.left + r.width / 2) / W) * 2 - 1, -((r.top + r.height / 2) / H) * 2 + 1, 0.5).unproject(camera).sub(camera.position).normalize();
        end.copy(camera.position).addScaledVector(ndc, D / ndc.dot(fwd));
        const viewHAtD = 2 * D * Math.tan((FOV * Math.PI) / 360);
        endW = (r.width / H) * viewHAtD;
        endH = (r.height / H) * viewHAtD;
      }
      const t = morphT * morphT * (3 - 2 * morphT);
      morph.position.lerpVectors(v, end, t);
      morph.quaternion.copy(camera.quaternion);
      morph.scale.set(startW + (endW - startW) * t, startH + (endH - startH) * t, 1);
      morphMat.opacity = morphT < 0.75 ? 1 : Math.max(0, 1 - (morphT - 0.75) / 0.25) * 0.9;
    }

    dust.material.opacity = Math.min(1, g("dust") * 0.5);
    dust.position.y = Math.sin(time * 0.15) * 0.3;
    canvas.style.opacity = String(Math.max(0, Math.min(1, g("fade"))));
    const scan = g("scan");
    scanLine.visible = scan > 0.01;
    scanLine.position.y = Math.sin(time * 1.6) * 2;
    scanMat.opacity = scan * 0.9;
  }

  let raf = 0, last = performance.now(), first = true, needs = true;
  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    direct(store.state, store.audit, store.morph, u, tA, tB, target, mobile);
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
    // Điện thoại: chỉ vẽ khi có thay đổi (tiết kiệm pin). Desktop: có chuyển động nền nhẹ.
    if (!mobile || moved > 1e-4 || needs) {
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
      textures.forEach((t) => t.dispose());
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

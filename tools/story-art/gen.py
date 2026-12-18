"""Sinh ảnh minh hoạ (SVG) cho câu chuyện cuộn của /thiet-ke-website.

Tất cả là hình vẽ vector tự dựng, nội dung là của chính Phúc Khánh Digital: logo gốc (public/brand/*.svg, nhúng
nguyên vẹn), câu chữ lấy từ messages/vi.ts, liên hệ theo phuckhanh.digital. Không ảnh chụp, không tài sản bên ngoài. Chạy lại:
    python3 tools/story-art/gen.py   → ghi vào public/story/
"""
import math
import os
import random
import re

OUT = os.path.join(os.path.dirname(__file__), "..", "..", "public", "story")
os.makedirs(OUT, exist_ok=True)
FONT = "Be Vietnam Pro, Segoe UI, Helvetica, Arial, sans-serif"
GOLD, GOLD2, AMBER = "#e9be57", "#f2ce72", "#ffb547"
INK, INK2 = "#0b0b0e", "#15141a"


def svg(w, h, body, defs=""):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">'
            f"<defs>{defs}</defs>{body}</svg>")


def t(x, y, s, size, fill="#fff", weight=400, anchor="start", ls=0, op=1, family=FONT):
    return (f'<text x="{x}" y="{y}" font-family="{family}" font-size="{size}" font-weight="{weight}" fill="{fill}" '
            f'text-anchor="{anchor}" letter-spacing="{ls}" opacity="{op}">{s}</text>')


def rr(x, y, w, h, r, fill, extra=""):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" {extra}/>'


COMMON_DEFS = f"""
<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff2b8"/><stop offset=".35" stop-color="{GOLD2}"/><stop offset=".7" stop-color="{GOLD}"/><stop offset="1" stop-color="#a86a10"/></linearGradient>
<radialGradient id="warm" cx=".5" cy=".5" r=".5"><stop stop-color="#ffd27a" stop-opacity=".95"/><stop offset=".5" stop-color="#ff9e2c" stop-opacity=".35"/><stop offset="1" stop-color="#ff9e2c" stop-opacity="0"/></radialGradient>
<radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>
<filter id="blur8"><feGaussianBlur stdDeviation="8"/></filter>
<filter id="blur24"><feGaussianBlur stdDeviation="24"/></filter>
<filter id="blur3"><feGaussianBlur stdDeviation="3"/></filter>
"""


# ---------------------------------------------------------------- Đồ hoạ dùng lại
BRAND = os.path.join(os.path.dirname(__file__), "..", "..", "public", "brand")
_logo_n = [0]


def _inline(name, x, y, h):
    """Nhúng nguyên vẹn một file logo SVG gốc (đổi id để không trùng) vào vị trí (x, y), cao h."""
    src = open(os.path.join(BRAND, name), encoding="utf-8").read()
    m = re.search(r'<svg[^>]*viewBox="([^"]+)"[^>]*>(.*)</svg>', src, re.S)
    vb, inner = m.group(1), m.group(2)
    vx, vy, vw, vh = (float(v) for v in vb.split())
    _logo_n[0] += 1
    pre = f"l{_logo_n[0]}"
    inner = re.sub(r'id="([^"]+)"', lambda k: f'id="{pre}{k.group(1)}"', inner)
    inner = re.sub(r'url\(#([^)]+)\)', lambda k: f"url(#{pre}{k.group(1)})", inner)
    inner = re.sub(r'href="#([^"]+)"', lambda k: f'href="#{pre}{k.group(1)}"', inner)
    w = h * vw / vh
    return f'<svg x="{x}" y="{y}" width="{w:.1f}" height="{h}" viewBox="{vb}">{inner}</svg>'


def pkd_mark(x, y, h):
    return _inline("logo-mark.svg", x, y, h)


def pkd_logo(x, y, h=48):
    """Logo Phúc Khánh Digital: biểu tượng chuông + chữ (bản nền tối)."""
    return pkd_mark(x, y, h) + _inline("logo-wordmark.svg", x + h * 1.32, y + h * 0.2, h * 0.62)


def monitor(cx, cy, s, glow=True):
    """Màn hình máy tính nhỏ đang mở một trang web (đồ hoạ trong cửa kính studio)."""
    g = [f'<g transform="translate({cx} {cy}) scale({s})">', '<rect x="-60" y="-44" width="120" height="78" rx="6" fill="#0e0d12" stroke="#3b3644" stroke-width="3"/>',
         '<rect x="-54" y="-38" width="108" height="66" rx="3" fill="#15131b"/>', f'<rect x="-48" y="-32" width="46" height="8" rx="3" fill="{GOLD2}"/>',
         '<rect x="-48" y="-18" width="38" height="5" rx="2" fill="#bdb8ae"/><rect x="-48" y="-9" width="30" height="5" rx="2" fill="#bdb8ae"/>',
         f'<rect x="-48" y="4" width="22" height="10" rx="3" fill="{GOLD}"/><rect x="6" y="-32" width="42" height="46" rx="4" fill="#2a2632"/>',
         f'<path d="M8 8 C20 -10 30 10 46 -24" stroke="{GOLD}" stroke-width="2.5" fill="none"/>',
         '<rect x="-8" y="34" width="16" height="14" fill="#2b2833"/><rect x="-26" y="46" width="52" height="6" rx="3" fill="#2b2833"/>']
    if glow:
        g.append('<ellipse cx="0" cy="-6" rx="90" ry="70" fill="url(#warm)" opacity=".35"/>')
    g.append("</g>")
    return "".join(g)


def thread_art(x, y, w, h, sw=4):
    return (f'<path d="M{x} {y+h*0.8} C{x+w*0.25} {y+h*0.2} {x+w*0.45} {y+h*1.05} {x+w*0.62} {y+h*0.5} S{x+w*0.9} {y-h*0.05} {x+w} {y+h*0.3}" '
            f'stroke="url(#gold)" stroke-width="{sw}" fill="none" stroke-linecap="round"/>')


def stars(n, w, h, seed=1, maxy=None):
    r = random.Random(seed)
    maxy = maxy or h
    return "".join(f'<circle cx="{r.random()*w:.0f}" cy="{r.random()*maxy:.0f}" r="{r.random()*1.6+0.3:.1f}" fill="#fff" opacity="{r.random()*0.7+0.2:.2f}"/>' for _ in range(n))


# ---------------------------------------------------------------- Cảnh 1: phố đêm, studio Phúc Khánh Digital sáng đèn, khách cầm điện thoại
def street_scene(w=1600, h=1000):
    r = random.Random(7)
    body = [rr(0, 0, w, h, 0, "url(#sky)"), stars(160, w, h, 3, h * 0.45)]
    body.append(f'<circle cx="{w*0.82}" cy="{h*0.14}" r="46" fill="#fff4d6" opacity=".95"/><circle cx="{w*0.82+18}" cy="{h*0.14-10}" r="42" fill="#121423"/>')
    # dãy nhà nền
    x = -20
    while x < w:
        bw = r.randint(120, 220)
        bh = r.randint(260, 460)
        body.append(rr(x, h * 0.72 - bh, bw, bh + 40, 4, "#141624"))
        for wy in range(int(h * 0.72 - bh + 30), int(h * 0.68), 46):
            for wx in range(x + 18, x + bw - 30, 38):
                if r.random() < 0.38:
                    body.append(rr(wx, wy, 18, 24, 2, "#ffcf7a", f'opacity="{r.random()*0.5+0.35:.2f}"'))
        x += bw + r.randint(6, 20)
    # mặt đường + phản chiếu
    body.append(rr(0, h * 0.8, w, h * 0.2, 0, "url(#road)"))
    # cột đèn
    lx = w * 0.9
    body.append(f'<rect x="{lx}" y="{h*0.36}" width="10" height="{h*0.45}" fill="#2a2b38"/><path d="M{lx-30} {h*0.36} h70" stroke="#2a2b38" stroke-width="8"/>'
                f'<circle cx="{lx-24}" cy="{h*0.38}" r="120" fill="url(#warm)" opacity=".8"/><circle cx="{lx-24}" cy="{h*0.38}" r="10" fill="#fff3cf"/>')
    # Studio Phúc Khánh Digital: bảng hiệu là logo gốc
    sx, sy, sw, sh = w * 0.14, h * 0.27, w * 0.52, h * 0.55
    body.append(rr(sx, sy, sw, sh, 6, "#1d1b26"))
    body.append(rr(sx + 20, sy + 20, sw - 40, 86, 10, "#121119", f'stroke="{GOLD}" stroke-width="2"'))
    body.append(f'<rect x="{sx+20}" y="{sy+20}" width="{sw-40}" height="86" rx="10" fill="url(#warm)" opacity=".25"/>')
    body.append(pkd_logo(sx + sw / 2 - 210, sy + 33, 60))
    # mái hiên sọc
    aw_y = sy + 130
    n = 14
    for i in range(n):
        c = GOLD if i % 2 == 0 else "#2c2633"
        x0 = sx - 20 + i * (sw + 40) / n
        body.append(f'<path d="M{x0} {aw_y} h{(sw+40)/n} l-6 70 h{-(sw+40)/n+12}z" fill="{c}"/>')
    body.append(f'<path d="M{sx-20} {aw_y+70} ' + " ".join(f"q{(sw+40)/n/2} 26 {(sw+40)/n} 0" for _ in range(n)) + f'" fill="{GOLD}" />')
    # cửa kính studio: bàn làm việc, màn hình đang dựng website, sợi chỉ vàng trên tường
    wx, wy, ww, wh = sx + 40, aw_y + 110, sw * 0.58, sh * 0.48
    body.append(rr(wx, wy, ww, wh, 8, "url(#shop)"))
    body.append(f'<ellipse cx="{wx+ww/2}" cy="{wy+wh/2}" rx="{ww*0.6}" ry="{wh*0.7}" fill="url(#warm)" opacity=".45"/>')
    body.append(thread_art(wx + 20, wy + 14, ww - 40, wh * 0.28, 3))
    body.append(rr(wx + 16, wy + wh * 0.78, ww - 32, 10, 3, "#3b2a1c"))
    for j in range(3):
        body.append(monitor(wx + ww * (0.2 + j * 0.3), wy + wh * 0.6, 0.85, False))
    body.append(t(wx + ww / 2, wy + wh - 14, "THIẾT KẾ WEBSITE", 16, "#2a1a0a", 800, "middle", 6, 0.55))
    body.append(f'<path d="M{wx} {wy} l{ww*0.35} {wh} M{wx+ww*0.25} {wy} l{ww*0.3} {wh*0.7}" stroke="#fff" stroke-width="10" opacity=".06"/>')
    # cửa + bảng MỞ CỬA
    dx, dy, dw, dh = wx + ww + 40, aw_y + 100, sw - (wx - sx) - ww - 80, sh - (aw_y - sy) - 100
    body.append(rr(dx, dy, dw, dh, 8, "#2b2433", f'stroke="{GOLD}" stroke-width="3"'))
    body.append(rr(dx + 16, dy + 16, dw - 32, dh * 0.5, 6, "url(#shop)"))
    body.append(rr(dx + dw / 2 - 60, dy + 34, 120, 52, 8, "#0f0e13", f'stroke="{GOLD2}" stroke-width="2"'))
    body.append(t(dx + dw / 2, dy + 56, "LUÔN", 15, GOLD2, 800, "middle", 2) + t(dx + dw / 2, dy + 76, "MỞ CỬA", 15, GOLD2, 800, "middle", 2))
    body.append(f'<circle cx="{dx+dw-22}" cy="{dy+dh*0.6}" r="6" fill="{GOLD}"/>')
    # dây đèn
    pts = []
    for i in range(23):
        px_ = sx - 10 + i * (sw + 20) / 22
        py_ = sy + 116 + math.sin(i / 22 * math.pi * 3) ** 2 * 18
        pts.append((px_, py_))
    body.append('<path d="M' + " L".join(f"{a:.0f} {b:.0f}" for a, b in pts) + '" stroke="#3a3340" stroke-width="2" fill="none"/>')
    for a, b in pts:
        body.append(f'<circle cx="{a:.0f}" cy="{b+6:.0f}" r="14" fill="url(#warm)"/><circle cx="{a:.0f}" cy="{b+6:.0f}" r="4" fill="#fff1c2"/>')
    # chậu cây, ghế
    for px_ in (sx - 10, sx + sw - 50):
        body.append(f'<path d="M{px_} {sy+sh-50} h60 l-8 50 h-44z" fill="#3a2a22"/>'
                    + "".join(f'<ellipse cx="{px_+30+math.cos(a)*22:.0f}" cy="{sy+sh-70+math.sin(a)*24:.0f}" rx="16" ry="9" transform="rotate({a*57:.0f} {px_+30+math.cos(a)*22:.0f} {sy+sh-70+math.sin(a)*24:.0f})" fill="#2f5d3a"/>' for a in [i * 0.8 for i in range(8)]))
    # nền vỉa hè
    body.append(rr(0, sy + sh, w, 18, 0, "#24222d"))
    # phản chiếu trên đường
    body.append(f'<rect x="{wx}" y="{sy+sh+30}" width="{ww}" height="120" fill="url(#warm)" opacity=".18" filter="url(#blur8)"/>')
    # người cầm điện thoại (bóng tối, màn hình sáng)
    px_, py_ = w * 0.76, h * 0.86
    body.append(f'<g transform="translate({px_} {py_})">'
                f'<path d="M-46 0 C-50 -120 -40 -200 0 -210 C40 -200 50 -120 46 0Z" fill="#0d0c12"/>'
                f'<circle cx="0" cy="-248" r="36" fill="#0d0c12"/>'
                f'<path d="M-20 -190 C-60 -150 -44 -120 -10 -130" stroke="#0d0c12" stroke-width="22" fill="none" stroke-linecap="round"/>'
                f'<rect x="-30" y="-158" width="30" height="50" rx="6" fill="#9fd6ff" transform="rotate(-18 -15 -133)"/>'
                f'<circle cx="-15" cy="-135" r="90" fill="#9fd6ff" opacity=".12" filter="url(#blur24)"/>'
                f'<path d="M-16 -146 a8 8 0 1 1 1 0 l-1 10z" fill="{GOLD}" transform="rotate(-18 -15 -133)"/>'
                "</g>")
    body.append(rr(0, 0, w, h, 0, "url(#vig)"))
    defs = COMMON_DEFS + """
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#070812"/><stop offset=".6" stop-color="#141530"/><stop offset="1" stop-color="#2a1f2b"/></linearGradient>
<linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#1a1820"/><stop offset="1" stop-color="#09090c"/></linearGradient>
<linearGradient id="shop" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffdc94"/><stop offset=".6" stop-color="#e9a94a"/><stop offset="1" stop-color="#8a5a1a"/></linearGradient>
"""
    return svg(w, h, "".join(body), defs)


# ---------------------------------------------------------------- Cảnh 2: bàn bàn giao (nhìn từ trên xuống)
def handover_scene(w=1600, h=1000):
    b = [rr(0, 0, w, h, 0, "url(#desk)")]
    # vân gỗ
    r = random.Random(4)
    for i in range(40):
        y = r.random() * h
        b.append(f'<path d="M0 {y:.0f} C{w*0.3:.0f} {y+r.uniform(-30,30):.0f} {w*0.6:.0f} {y+r.uniform(-30,30):.0f} {w} {y+r.uniform(-20,20):.0f}" stroke="#000" stroke-opacity=".12" stroke-width="{r.uniform(1,4):.1f}" fill="none"/>')
    # ánh đèn bàn
    b.append(f'<circle cx="{w*0.62}" cy="{h*0.35}" r="520" fill="url(#warm)" opacity=".35"/>')
    # laptop nhìn từ trên
    lx, ly, lw, lh = w * 0.43, h * 0.12, 720, 470
    b.append(f'<g transform="rotate(-6 {lx+lw/2} {ly+lh/2})">'
             + rr(lx + 14, ly + 18, lw, lh, 26, "#000", 'opacity=".45" filter="url(#blur8)"')
             + rr(lx, ly, lw, lh, 26, "#2a2a30")
             + rr(lx + 22, ly + 22, lw - 44, lh - 44, 12, "#0e0e12")
             + mini_site(lx + 22, ly + 22, lw - 44, lh - 44)
             + "</g>")
    # chùm chìa khoá + thẻ tên miền
    kx, ky = w * 0.3, h * 0.8
    b.append(f'<g transform="translate({kx} {ky}) rotate(-18)">'
             f'<circle r="54" fill="none" stroke="url(#gold)" stroke-width="10"/>'
             f'<g transform="translate(40 30) rotate(30)"><rect x="0" y="-16" width="170" height="32" rx="8" fill="url(#gold)"/><circle cx="18" cy="0" r="9" fill="#5a3a10"/>'
             f'<path d="M170 -16 h40 v12 h-12 v10 h12 v10 h-40z" fill="url(#gold)"/></g>'
             f'<g transform="translate(-60 30) rotate(110)"><rect x="0" y="-12" width="120" height="24" rx="6" fill="#c9c6bd"/><path d="M120 -12 h26 v8 h-8 v8 h8 v8 h-26z" fill="#c9c6bd"/></g>'
             f'<g transform="translate(-30 -60) rotate(-20)">'
             + rr(-120, -46, 240, 92, 14, "#151419", f'stroke="{GOLD}" stroke-width="3"')
             + t(0, -8, "TÊN MIỀN", 16, GOLD, 700, "middle", 4)
             + t(0, 26, "phuckhanh.digital", 24, "#fff", 700, "middle")
             + "</g></g>")
    # sổ tay tài liệu
    nx, ny = w * 0.06, h * 0.08
    b.append(f'<g transform="rotate(5 {nx+200} {ny+260})">'
             + rr(nx + 10, ny + 14, 400, 520, 18, "#000", 'opacity=".45" filter="url(#blur8)"')
             + rr(nx, ny, 400, 520, 18, "#1b1a20", f'stroke="{GOLD}" stroke-width="2"')
             + rr(nx, ny, 36, 520, 14, "#121116")
             + pkd_mark(nx + 190, ny + 44, 54)
             + t(nx + 220, ny + 150, "TÀI LIỆU", 34, GOLD2, 800, "middle", 6)
             + t(nx + 220, ny + 194, "BÀN GIAO", 34, GOLD2, 800, "middle", 6)
             + f'<path d="M{nx+120} {ny+232} h200" stroke="{GOLD}" stroke-width="2"/>'
             + "".join(t(nx + 120, ny + 290 + i * 46, s, 22, "#d8d4cc", 500) + f'<path d="M{nx+92} {ny+282+i*46} l8 8 l14 -16" stroke="{GOLD}" stroke-width="4" fill="none"/>'
                       for i, s in enumerate(["Quyền quản trị", "Hướng dẫn cập nhật", "Tên miền &amp; hosting", "Form khách hàng"]))
             + t(nx + 220, ny + 490, "PHÚC KHÁNH DIGITAL", 16, GOLD, 700, "middle", 4)
             + "</g>")
    # điện thoại hiển thị thông báo khách mới
    phx, phy = w * 0.68, h * 0.6
    b.append(f'<g transform="translate({phx} {phy}) rotate(12)">'
             + rr(8, 12, 230, 380, 34, "#000", 'opacity=".5" filter="url(#blur8)"')
             + rr(0, 0, 230, 380, 34, "#26262c") + rr(10, 10, 210, 360, 26, "#0f1016")
             + rr(24, 60, 182, 86, 16, "#1d1c24", f'stroke="{GOLD}" stroke-width="1.5"')
             + t(40, 92, "Khách mới", 18, GOLD2, 700) + t(40, 124, "Hỏi làm website", 16, "#e8e4da")
             + rr(24, 160, 182, 86, 16, "#1d1c24") + t(40, 192, "Tin nhắn Zalo", 18, GOLD2, 700) + t(40, 224, "Cần landing page", 16, "#e8e4da")
             + "</g>")
    # ly cà phê
    cx, cy = w * 0.9, h * 0.22
    b.append(f'<circle cx="{cx+10}" cy="{cy+14}" r="96" fill="#000" opacity=".4" filter="url(#blur8)"/>'
             f'<circle cx="{cx}" cy="{cy}" r="96" fill="#f1ede6"/><circle cx="{cx}" cy="{cy}" r="74" fill="#6b3d1e"/>'
             f'<path d="M{cx-30} {cy-10} q30 -40 60 0 q-30 50 -60 0z M{cx} {cy-30} v60" fill="#e8cfa9" stroke="#e8cfa9" stroke-width="4"/>'
             f'<path d="M{cx+92} {cy-20} q40 20 0 50" stroke="#f1ede6" stroke-width="16" fill="none"/>')
    # lá cây
    for i in range(9):
        a = -0.4 + i * 0.32
        b.append(f'<ellipse cx="{w*0.98+math.cos(a+2.5)*150:.0f}" cy="{h*0.95+math.sin(a+2.5)*150:.0f}" rx="120" ry="34" fill="#22492d" transform="rotate({(a+2.5)*57:.0f} {w*0.98+math.cos(a+2.5)*150:.0f} {h*0.95+math.sin(a+2.5)*150:.0f})"/>')
    # bút
    b.append(f'<g transform="translate({w*0.36} {h*0.86}) rotate(-28)"><rect width="300" height="16" rx="8" fill="#141318"/><rect x="250" width="50" height="16" rx="8" fill="url(#gold)"/></g>')
    b.append(rr(0, 0, w, h, 0, "url(#vig)"))
    defs = COMMON_DEFS + """<linearGradient id="desk" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#3a2618"/><stop offset=".5" stop-color="#2a1b12"/><stop offset="1" stop-color="#170f0a"/></linearGradient>"""
    return svg(w, h, "".join(b), defs)


# ---------------------------------------------------------------- Cảnh 3: chìa khoá vàng + ổ khoá mở + thẻ chủ sở hữu
def ownership_scene(w=1600, h=1000):
    b = [rr(0, 0, w, h, 0, "url(#velvet)")]
    r = random.Random(11)
    for _ in range(26):
        b.append(f'<circle cx="{r.random()*w:.0f}" cy="{r.random()*h:.0f}" r="{r.uniform(10,60):.0f}" fill="{GOLD}" opacity="{r.uniform(.04,.14):.2f}" filter="url(#blur8)"/>')
    b.append(f'<circle cx="{w*0.5}" cy="{h*0.5}" r="460" fill="url(#warm)" opacity=".3"/>')
    # sợi chỉ vàng uốn lượn
    b.append(f'<path d="M-40 {h*0.78} C{w*0.2} {h*0.55} {w*0.3} {h*0.95} {w*0.46} {h*0.62} S{w*0.66} {h*0.2} {w*0.8} {h*0.42} S{w*0.98} {h*0.8} {w+40} {h*0.6}" stroke="url(#gold)" stroke-width="7" fill="none"/>')
    # ổ khoá mở
    lx, ly = w * 0.3, h * 0.5
    b.append(f'<g transform="translate({lx} {ly}) rotate(-8)">'
             f'<path d="M-70 -60 v-80 a70 70 0 0 1 140 0 v-10" stroke="url(#gold)" stroke-width="26" fill="none" stroke-linecap="round" transform="translate(0 -10) rotate(-14 70 -60)"/>'
             + rr(-120, -70, 240, 200, 30, "url(#gold)")
             + rr(-104, -54, 208, 168, 22, "none", 'stroke="#fff6d0" stroke-opacity=".5" stroke-width="2"')
             + '<circle cx="0" cy="10" r="22" fill="#5b3a0e"/><rect x="-8" y="16" width="16" height="50" rx="6" fill="#5b3a0e"/>'
             "</g>")
    # chìa khoá lớn
    b.append(f'<g transform="translate({w*0.5} {h*0.66}) rotate(-24)">'
             f'<circle r="70" fill="none" stroke="url(#gold)" stroke-width="22"/><circle r="26" fill="url(#gold)" opacity=".5"/>'
             f'<rect x="70" y="-14" width="330" height="28" rx="10" fill="url(#gold)"/>'
             f'<path d="M330 14 v40 h22 v-22 h18 v34 h22 v-52z" fill="url(#gold)"/></g>')
    # thẻ chủ sở hữu
    cx, cy = w * 0.6, h * 0.16
    b.append(f'<g transform="translate({cx} {cy}) rotate(6)">'
             + rr(12, 16, 520, 330, 24, "#000", 'opacity=".5" filter="url(#blur8)"')
             + rr(0, 0, 520, 340, 24, "#141318", f'stroke="{GOLD}" stroke-width="2"')
             + t(40, 64, "GIẤY BÀN GIAO", 18, GOLD, 700, "start", 5)
             + t(40, 118, "Chủ sở hữu: Bạn", 40, "#fff", 800)
             + "".join(f'<path d="M44 {164+i*44} l9 9 l17 -19" stroke="{GOLD}" stroke-width="4" fill="none"/>' + t(84, 182 + i * 44, s, 24, "#dcd7cd", 500)
                       for i, s in enumerate(["Tên miền đứng tên bạn", "Toàn quyền nội dung", "Tài liệu &amp; mật khẩu quản trị"]))
             + pkd_mark(436, 22, 56)
             + f'<path d="M40 300 h200" stroke="#3a3540" stroke-width="2"/>' + t(40, 322, "Bàn giao bởi Phúc Khánh Digital", 15, "#a7a29a", 500)
             + "</g>")
    b.append(rr(0, 0, w, h, 0, "url(#vig)"))
    defs = COMMON_DEFS + """<radialGradient id="velvet" cx=".5" cy=".45" r=".8"><stop stop-color="#2a1c10"/><stop offset=".6" stop-color="#140e0a"/><stop offset="1" stop-color="#070605"/></radialGradient>"""
    return svg(w, h, "".join(b), defs)


# ---------------------------------------------------------------- Màn hình website (trang Thiết kế website của Phúc Khánh Digital)
NAV = ["Dịch vụ", "Bàn giao", "Cách làm việc", "Hỏi đáp"]
SERVICES = [("Website doanh nghiệp", "Cho cửa hàng, doanh nghiệp cần hiện diện đáng tin."),
            ("Landing page", "Cho chiến dịch hoặc một sản phẩm cụ thể."),
            ("Website giới thiệu sản phẩm", "Cho cửa hàng có nhiều mặt hàng cần trình bày.")]


def svc_icon(k, cx, cy, s=1.0):
    """Biểu tượng 3 nhóm dịch vụ: laptop / điện thoại một mục tiêu / lưới sản phẩm."""
    g = f'<g transform="translate({cx} {cy}) scale({s})">'
    if k == 0:
        g += (rr(-70, -46, 140, 88, 8, "#0e0d12", f'stroke="{GOLD}" stroke-width="3"') + rr(-58, -34, 50, 10, 3, GOLD2)
              + rr(-58, -16, 70, 6, 3, "#bdb8ae") + rr(-58, -4, 56, 6, 3, "#bdb8ae") + rr(-86, 46, 172, 10, 5, GOLD))
    elif k == 1:
        g += (rr(-34, -60, 68, 120, 12, "#0e0d12", f'stroke="{GOLD}" stroke-width="3"') + f'<circle cx="0" cy="-6" r="22" fill="none" stroke="{GOLD2}" stroke-width="4"/>'
              + f'<circle cx="0" cy="-6" r="8" fill="{GOLD2}"/>' + rr(-22, 28, 44, 14, 5, GOLD))
    else:
        g += "".join(rr(-66 + (i % 3) * 46, -50 + (i // 3) * 54, 40, 46, 6, "#0e0d12", f'stroke="{GOLD if i != 4 else GOLD2}" stroke-width="3"') for i in range(6))
    return g + "</g>"


def hero_art(x, y, w, h, cid):
    """Khung minh hoạ bên phải hero: sợi chỉ vàng nối laptop và điện thoại, logo chuông sáng."""
    return (f'<clipPath id="{cid}"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="26"/></clipPath>'
            f'<g clip-path="url(#{cid})"><rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#17141c"/>'
            f'<circle cx="{x+w*0.55}" cy="{y+h*0.45}" r="{h*0.75}" fill="url(#warm)" opacity=".35"/>'
            + thread_art(x - 20, y + h * 0.35, w + 40, h * 0.5, 6)
            + f'<g transform="translate({x+w*0.08} {y+h*0.28})">' + rr(0, 0, w * 0.52, h * 0.5, 14, "#0e0d12", f'stroke="#3b3644" stroke-width="4"')
            + rr(18, 18, w * 0.22, 16, 5, GOLD2) + rr(18, 48, w * 0.3, 10, 4, "#bdb8ae") + rr(18, 68, w * 0.24, 10, 4, "#bdb8ae") + rr(18, 96, w * 0.12, 26, 8, GOLD)
            + rr(w * 0.33, 18, w * 0.16, h * 0.4, 10, "#2a2632") + rr(-26, h * 0.5, w * 0.52 + 52, 16, 8, "#2b2833") + "</g>"
            + f'<g transform="translate({x+w*0.68} {y+h*0.34})">' + rr(0, 0, w * 0.2, h * 0.56, 22, "#0e0d12", f'stroke="#3b3644" stroke-width="4"')
            + rr(14, 26, w * 0.12, 12, 4, GOLD2) + rr(14, 50, w * 0.16, 8, 4, "#bdb8ae") + rr(14, h * 0.44, w * 0.2 - 28, 22, 8, GOLD) + "</g>"
            + pkd_mark(x + w * 0.66, y + h * 0.05, h * 0.24)
            + "</g>")


def mini_site(x, y, w, h, mode="final"):
    """Trang /thiet-ke-website của Phúc Khánh Digital thu nhỏ trong khung (x, y, w, h). mode: wire | gray | final."""
    s = w / 1600
    g = [f'<g transform="translate({x} {y}) scale({s})">']
    W, H = 1600, h / s
    wire = mode == "wire"
    gray = mode == "gray"
    bg = "#0f0e13" if not wire else "#0d0d10"
    g.append(rr(0, 0, W, H, 0, bg))
    line = 'stroke="#e9be57" stroke-width="3" stroke-dasharray="14 10"' if wire else ""

    def box(bx, by, bw, bh, r, fill):
        return rr(bx, by, bw, bh, r, "none", line) if wire else rr(bx, by, bw, bh, r, "#3a3a42" if gray else fill)

    # nav
    if wire:
        g.append(box(60, 40, 300, 50, 10, ""))
    elif gray:
        g.append(rr(60, 44, 280, 40, 10, "#3a3a42"))
    else:
        g.append(pkd_logo(60, 34, 62))
    for i in range(4):
        g.append(box(640 + i * 178, 52, 120, 24, 8, "#2a2930") if (wire or gray) else t(640 + i * 178, 74, NAV[i], 24, "#d6d2c8", 500))
    g.append(box(1360, 36, 190, 60, 14, GOLD))
    if not (wire or gray):
        g.append(t(1455, 76, "Nhận tư vấn", 24, INK, 800, "middle"))
    # hero
    if wire:
        g += [box(80, 170, 660, 64, 8, ""), box(80, 250, 640, 64, 8, ""), box(80, 330, 560, 64, 8, ""), box(80, 430, 560, 24, 6, ""), box(80, 466, 500, 24, 6, ""), box(80, 530, 300, 76, 16, ""), box(400, 530, 220, 76, 16, ""), box(800, 160, 720, 460, 24, "")]
        g.append('<path d="M800 160 L1520 620 M1520 160 L800 620" stroke="#e9be57" stroke-width="2" opacity=".6"/>')
    elif gray:
        g += [rr(80, 170, 660, 60, 10, "#4a4a52"), rr(80, 250, 620, 60, 10, "#4a4a52"), rr(80, 330, 540, 60, 10, "#4a4a52"), rr(80, 430, 560, 22, 6, "#34343a"), rr(80, 466, 480, 22, 6, "#34343a"), rr(80, 530, 300, 76, 16, "#56565e"), rr(400, 530, 220, 76, 16, "#3a3a42"), rr(800, 160, 720, 480, 24, "#2c2c33")]
    else:
        g.append(t(80, 140, "THIẾT KẾ WEBSITE", 20, GOLD, 700, "start", 6))
        g.append(t(80, 222, "Website giúp khách", 66, "#fff", 800))
        g.append(t(80, 300, "hiểu bạn làm gì —", 66, "#fff", 800))
        g.append(t(80, 378, "và biết cách liên hệ.", 66, GOLD2, 800))
        g.append(t(80, 440, "Chúng tôi bắt đầu từ việc khách của bạn cần biết gì,", 25, "#bdb8ae"))
        g.append(t(80, 476, "rồi mới đến giao diện.", 25, "#bdb8ae"))
        g.append(rr(80, 530, 330, 76, 18, GOLD) + t(245, 578, "Gửi link nhận góp ý", 26, INK, 800, "middle"))
        g.append(rr(430, 530, 220, 76, 18, "none", 'stroke="#55525c" stroke-width="2"') + t(540, 578, "Xem dịch vụ", 26, "#fff", 600, "middle"))
        g.append(hero_art(800, 160, 720, 480, f"hc{int(x)}{int(y)}{int(w)}"))
    # 3 nhóm dịch vụ
    for k in range(3):
        bx = 80 + k * 490
        if wire:
            g.append(box(bx, 700, 440, 260, 20, ""))
        elif gray:
            g.append(rr(bx, 700, 440, 260, 20, "#2c2c33"))
        else:
            g.append(rr(bx, 700, 440, 260, 20, "#1b1a21", 'stroke="#2e2b35" stroke-width="2"') + rr(bx, 700, 440, 150, 20, "#231f29") + svc_icon(k, bx + 220, 772, 0.9)
                     + t(bx + 30, 892, SERVICES[k][0], 29, "#fff", 700)
                     + t(bx + 30, 930, SERVICES[k][1][:38] + ("…" if len(SERVICES[k][1]) > 38 else ""), 20, "#a7a29a"))
    g.append("</g>")
    return "".join(g)


def site_screen(mode="final", w=1600, h=1000, overlay=""):
    body = mini_site(0, 0, w, h, mode)
    if overlay == "test":
        body += (rr(1020, 560, 520, 380, 24, "#121116", f'stroke="{GOLD}" stroke-width="3"') + t(1060, 620, "KIỂM TRA TRƯỚC KHI LÊN MẠNG", 22, GOLD, 700, "start", 2)
                 + "".join(f'<path d="M1064 {670+i*62} l12 12 l22 -26" stroke="{GOLD}" stroke-width="6" fill="none"/>' + t(1112, 690 + i * 62, s, 30, "#fff", 600)
                           for i, s in enumerate(["Hiển thị trên điện thoại", "Hiển thị trên máy tính", "Form liên hệ gửi được", "Nút Zalo hoạt động"])))
    if overlay == "live":
        body += (rr(560, 112, 500, 64, 32, "#14321f", 'stroke="#4ade80" stroke-width="2"') + '<circle cx="600" cy="144" r="10" fill="#4ade80"/>'
                 + t(626, 154, "Đã lên mạng · phuckhanh.digital", 26, "#d9fbe5", 700))
    return svg(w, h, body, COMMON_DEFS)


def phone_frame(content, w=600, h=1280, status_dark=True):
    return svg(w, h, rr(0, 0, w, h, 0, INK if status_dark else "#f4f1ea") + t(40, 48, "9:41", 24, "#fff" if status_dark else "#111", 700)
               + rr(w - 96, 30, 52, 22, 6, "none", f'stroke="{"#fff" if status_dark else "#111"}" stroke-width="2"') + content, COMMON_DEFS)


def phone_good():
    c = [pkd_logo(36, 80, 52), rr(500, 84, 64, 44, 12, "none", 'stroke="#55525c" stroke-width="2"') + '<path d="M516 98 h32 M516 106 h32 M516 114 h32" stroke="#fff" stroke-width="3"/>',
         t(36, 196, "THIẾT KẾ WEBSITE", 18, GOLD, 700, "start", 5),
         t(36, 256, "Website giúp khách", 46, "#fff", 800), t(36, 312, "hiểu bạn làm gì —", 46, "#fff", 800), t(36, 368, "và biết cách liên hệ.", 46, GOLD2, 800),
         t(36, 420, "Gửi link website hoặc fanpage hiện có", 23, "#bdb8ae"), t(36, 452, "để nhận góp ý.", 23, "#bdb8ae"),
         hero_art(36, 490, 528, 260, "hp"),
         rr(36, 784, 528, 84, 20, GOLD) + t(300, 836, "Gửi link nhận góp ý qua Zalo", 26, INK, 800, "middle"),
         rr(36, 884, 528, 84, 20, "none", 'stroke="#55525c" stroke-width="2"') + t(300, 936, "Gọi 0886 684 778", 26, "#fff", 600, "middle")]
    for k in range(2):
        bx = 36 + k * 272
        c.append(rr(bx, 1000, 256, 240, 20, "#1b1a21") + rr(bx, 1000, 256, 130, 20, "#231f29") + svc_icon(k, bx + 128, 1064, 0.7)
                 + t(bx + 20, 1176, SERVICES[k][0].replace("Website ", "Website\u00a0")[:20], 22, "#fff", 700))
    return phone_frame("".join(c))


def phone_bad(level):
    """3 lỗi hay gặp: 1 không rõ bán gì, 2 vỡ bố cục trên điện thoại, 3 không có cách liên hệ."""
    c = []
    if level == 1:
        c += [rr(36, 84, 140, 40, 8, "#2a2930"), t(36, 230, "CHÀO MỪNG BẠN", 46, "#8f8a96", 800), t(36, 286, "ĐẾN VỚI WEBSITE", 46, "#8f8a96", 800), t(36, 342, "CỦA CHÚNG TÔI", 46, "#8f8a96", 800),
              rr(36, 400, 528, 300, 20, "#25242b"), '<path d="M36 400 L564 700 M564 400 L36 700" stroke="#3a3942" stroke-width="3"/>']
        for i in range(8):
            c.append(rr(36, 740 + i * 40, 528 - (i % 3) * 70, 16, 6, "#2e2d35"))
        c.append(t(300, 1180, "?", 160, "#e9be57", 800, "middle", 0, 0.9))
    elif level == 2:
        # Một trang máy tính bị thu nhỏ nguyên xi trên điện thoại: chữ li ti, tràn ngang, nút lệch.
        c.append(f'<g transform="scale(.42)">{mini_site(0, 0, 1600, 2000, "gray")}</g>')
        c.append(rr(250, 260, 600, 120, 10, "#1b1a21", 'stroke="#ef4444" stroke-width="3"'))
        c.append(t(270, 330, "Chữ quá nhỏ, phải phóng to mới đọc được…", 22, "#ccc"))
        c.append(f'<path d="M560 0 v{1280}" stroke="#ef4444" stroke-width="4" stroke-dasharray="16 12"/>')
        c.append(rr(380, 520, 260, 90, 14, GOLD, 'transform="rotate(8 500 560)"') + t(500, 575, "Liên h", 30, INK, 800, "middle"))
        c.append(rr(60, 900, 420, 60, 10, "#2a2930") + rr(140, 930, 420, 60, 10, "#3a3942"))
        c.append(t(300, 1180, "↔", 140, "#ef4444", 800, "middle", 0, 0.9))
    else:
        c += [rr(36, 84, 140, 40, 8, "#2a2930"), t(36, 220, "Về chúng tôi", 44, "#fff", 800)]
        for i in range(19):
            c.append(rr(36, 260 + i * 38, 528 - (i * 37) % 120, 14, 6, "#2e2d35"))
        c.append(rr(36, 1010, 528, 120, 16, "none", 'stroke="#55525c" stroke-dasharray="10 8" stroke-width="2"') + t(300, 1082, "Liên hệ ở đâu?", 30, "#8f8a96", 700, "middle"))
        c.append(t(300, 1230, "∅", 70, "#e9be57", 800, "middle", 0, 0.9))
    return phone_frame("".join(c))


def phone_landing():
    """Landing page: một trang, một mục tiêu (nội dung gói Landing page của PKD)."""
    c = [rr(0, 70, 600, 620, 0, "url(#warm)", 'opacity=".45"'), pkd_mark(258, 96, 84), t(300, 236, "LANDING PAGE", 22, GOLD, 700, "middle", 6),
         t(300, 312, "Một trang,", 64, "#fff", 800, "middle"), t(300, 384, "một mục tiêu.", 64, GOLD2, 800, "middle"),
         f'<circle cx="300" cy="560" r="112" fill="none" stroke="url(#gold)" stroke-width="14"/><circle cx="300" cy="560" r="70" fill="none" stroke="url(#gold)" stroke-width="12"/>'
         f'<circle cx="300" cy="560" r="26" fill="url(#gold)"/><path d="M300 560 L440 420" stroke="#fff4d6" stroke-width="8" stroke-linecap="round"/><path d="M440 420 l-6 30 l26 -26z M440 420 l30 -6 l-26 26z" fill="#fff4d6"/>',
         t(300, 730, "Cho chiến dịch hoặc một sản phẩm cụ thể.", 24, "#d8d4cc", 500, "middle"),
         rr(40, 790, 520, 100, 24, GOLD) + t(300, 853, "Gửi link nhận góp ý qua Zalo", 30, INK, 800, "middle")]
    for i, s in enumerate(["Một trang tập trung một mục tiêu", "Form liên hệ có lưu trữ", "Gắn đo lường theo yêu cầu"]):
        c.append(f'<path d="M50 {955+i*70} l10 10 l20 -24" stroke="{GOLD}" stroke-width="5" fill="none"/>' + t(96, 972 + i * 70, s, 26, "#fff", 500))
    return phone_frame("".join(c))


def phone_chat():
    c = [rr(0, 70, 600, 110, 0, "#17161c"), '<circle cx="74" cy="125" r="38" fill="#0b0b0e" stroke="#3b3644" stroke-width="2"/>', pkd_mark(44, 100, 52),
         t(124, 118, "Phúc Khánh Digital", 26, "#fff", 700), t(124, 150, "Luôn mở cửa · 0886 684 778", 18, "#4ade80", 500)]
    msgs = [(1, "Chào Phúc Khánh Digital, mình muốn làm website ạ"), (0, "Dạ chào anh/chị! Anh/chị gửi link website hoặc fanpage hiện có để bên em xem trước nhé"),
            (1, "Mình gửi link fanpage nè"), (0, "Dạ bên em xem và gửi góp ý cho anh/chị ạ")]
    y = 240
    for me, s in msgs:
        words, lines, cur = s.split(), [], ""
        for wd in words:
            if len(cur) + len(wd) + 1 > 26 and cur:
                lines.append(cur)
                cur = wd
            else:
                cur = (cur + " " + wd).strip()
        lines.append(cur)
        hh = 30 + len(lines) * 36
        bx = 180 if me else 36
        c.append(rr(bx, y, 384, hh, 26, GOLD if me else "#24232b"))
        for k, ln in enumerate(lines):
            c.append(t(bx + 24, y + 44 + k * 36, ln, 24, INK if me else "#fff", 500))
        y += hh + 26
    c.append(rr(36, 1150, 528, 80, 40, "#1d1c24") + t(70, 1200, "Nhập tin nhắn…", 24, "#77737e"))
    return phone_frame("".join(c))


def blank_phone():
    c = [rr(36, 120, 528, 70, 35, "#1d1c24") + t(70, 165, "website-cua-ban.vn", 26, "#8f8a96"),
         f'<circle cx="300" cy="560" r="110" fill="none" stroke="{GOLD}" stroke-width="16"/><path d="M380 640 l110 110" stroke="{GOLD}" stroke-width="26" stroke-linecap="round"/>',
         t(300, 860, "Không tìm thấy", 44, "#fff", 800, "middle"), t(300, 914, "trang web này", 44, "#fff", 800, "middle"),
         t(300, 990, "Khách tìm bạn nhưng không thấy gì.", 24, "#8f8a96", 500, "middle")]
    return phone_frame("".join(c))


def tablet_catalog(w=960, h=1280):
    """Tablet: trang 'Ba nhóm dịch vụ' của Phúc Khánh Digital."""
    c = [rr(0, 0, w, h, 0, INK), pkd_logo(40, 44, 64), rr(720, 50, 200, 56, 14, GOLD), t(820, 87, "Nhận tư vấn", 22, INK, 800, "middle"),
         t(40, 196, "DỊCH VỤ", 20, GOLD, 700, "start", 6), t(40, 262, "Ba nhóm dịch vụ", 56, "#fff", 800)]
    inc = [["Trang giới thiệu, dịch vụ, liên hệ", "Tối ưu cho điện thoại"], ["Một trang tập trung một mục tiêu", "Form liên hệ có lưu trữ"],
           ["Danh mục và trang sản phẩm", "Nút liên hệ/Zalo trên từng sản phẩm"]]
    for k in range(3):
        cy_ = 310 + k * 315
        c.append(rr(40, cy_, 880, 290, 24, "#1b1a21", f'stroke="{GOLD if k == 2 else "#2e2b35"}" stroke-width="2"') + rr(40, cy_, 260, 290, 24, "#231f29")
                 + svc_icon(k, 170, cy_ + 145, 1.25)
                 + t(330, cy_ + 64, f"0{k+1}", 20, GOLD, 700, "start", 3) + t(330, cy_ + 108, SERVICES[k][0], 34, "#fff", 800)
                 + t(330, cy_ + 148, SERVICES[k][1], 21, "#bdb8ae")
                 + "".join(f'<path d="M332 {cy_+186+i*40} l8 8 l14 -16" stroke="{GOLD}" stroke-width="4" fill="none"/>' + t(362, cy_ + 198 + i * 40, s_, 22, "#e8e4da", 500) for i, s_ in enumerate(inc[k])))
    return svg(w, h, "".join(c), COMMON_DEFS)


def write(name, s):
    with open(os.path.join(OUT, name), "w", encoding="utf-8") as f:
        f.write(s)


if __name__ == "__main__":
    write("scene-street.svg", street_scene())
    write("scene-handover.svg", handover_scene())
    write("scene-ownership.svg", ownership_scene())
    write("screen-site.svg", site_screen("final"))
    write("screen-wire.svg", site_screen("wire"))
    write("screen-gray.svg", site_screen("gray"))
    write("screen-test.svg", site_screen("final", overlay="test"))
    write("screen-live.svg", site_screen("final", overlay="live"))
    write("phone-site.svg", phone_good())
    write("phone-bad1.svg", phone_bad(1))
    write("phone-bad2.svg", phone_bad(2))
    write("phone-bad3.svg", phone_bad(3))
    write("phone-landing.svg", phone_landing())
    write("phone-chat.svg", phone_chat())
    write("phone-blank.svg", blank_phone())
    write("tablet-catalog.svg", tablet_catalog())
    print("ok", sorted(os.listdir(OUT)))

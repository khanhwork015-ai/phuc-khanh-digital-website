"""Sinh ảnh minh hoạ (SVG) cho câu chuyện cuộn của /thiet-ke-website.

Tất cả là hình vẽ vector tự dựng: không ảnh chụp, không tài sản bên ngoài. Thương hiệu "Mây Bakery" và
tên miền trong ảnh là KHÁCH HÀNG GIẢ ĐỊNH để minh hoạ (không phải case thật). Chạy lại:
    python3 tools/story-art/gen.py   → ghi vào public/story/
"""
import math
import os
import random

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
def bread(cx, cy, s, kind=0):
    """Ổ bánh mì / croissant / bánh kem nhỏ, kiểu vector ấm."""
    if kind == 0:  # bánh mì
        return (f'<g transform="translate({cx} {cy}) scale({s})"><ellipse rx="60" ry="22" fill="#c9852f"/>'
                f'<ellipse rx="56" ry="17" cy="-4" fill="#e3a54a"/>'
                + "".join(f'<path d="M{-30+i*20} -14 q8 8 14 0" stroke="#fff0c8" stroke-width="3" fill="none" opacity=".7"/>' for i in range(4))
                + "</g>")
    if kind == 1:  # croissant
        return (f'<g transform="translate({cx} {cy}) scale({s})"><path d="M-55 8 Q-40 -30 0 -32 Q40 -30 55 8 Q30 -6 0 -6 Q-30 -6 -55 8Z" fill="#dc9a3e"/>'
                + "".join(f'<path d="M{-36+i*18} -24 q6 14 0 26" stroke="#9c5a18" stroke-width="3" fill="none"/>' for i in range(5))
                + "</g>")
    return (f'<g transform="translate({cx} {cy}) scale({s})"><rect x="-40" y="-30" width="80" height="44" rx="8" fill="#f6e7d4"/>'
            f'<rect x="-40" y="-36" width="80" height="14" rx="7" fill="#f3b6b0"/><circle cx="0" cy="-42" r="7" fill="#d6423b"/>'
            f'<path d="M-40 -6 h80" stroke="#e9be57" stroke-width="3"/></g>')


def cloud_logo(x, y, s=1, fill=GOLD):
    """Logo giả định Mây Bakery: đám mây + chữ."""
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M0 18 q0 -18 18 -18 q6 -14 22 -10 q14 -8 24 6 q16 0 16 16 q0 12 -14 12 h-52 q-14 0 -14 -6z" fill="{fill}"/>'
            + t(96, 24, "Mây Bakery", 22, "#fff", 700) + "</g>")


def stars(n, w, h, seed=1, maxy=None):
    r = random.Random(seed)
    maxy = maxy or h
    return "".join(f'<circle cx="{r.random()*w:.0f}" cy="{r.random()*maxy:.0f}" r="{r.random()*1.6+0.3:.1f}" fill="#fff" opacity="{r.random()*0.7+0.2:.2f}"/>' for _ in range(n))


# ---------------------------------------------------------------- Cảnh 1: phố đêm, tiệm bánh, khách cầm điện thoại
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
    # Tiệm bánh
    sx, sy, sw, sh = w * 0.14, h * 0.27, w * 0.52, h * 0.55
    body.append(rr(sx, sy, sw, sh, 6, "#1d1b26"))
    body.append(rr(sx + 20, sy + 20, sw - 40, 86, 10, "#121119", f'stroke="{GOLD}" stroke-width="2"'))
    body.append(f'<rect x="{sx+20}" y="{sy+20}" width="{sw-40}" height="86" rx="10" fill="url(#warm)" opacity=".25"/>')
    body.append(t(sx + sw / 2, sy + 78, "TIỆM BÁNH MÂY", 46, GOLD2, 800, "middle", 6))
    # mái hiên sọc
    aw_y = sy + 130
    n = 14
    for i in range(n):
        c = GOLD if i % 2 == 0 else "#2c2633"
        x0 = sx - 20 + i * (sw + 40) / n
        body.append(f'<path d="M{x0} {aw_y} h{(sw+40)/n} l-6 70 h{-(sw+40)/n+12}z" fill="{c}"/>')
    body.append(f'<path d="M{sx-20} {aw_y+70} ' + " ".join(f"q{(sw+40)/n/2} 26 {(sw+40)/n} 0" for _ in range(n)) + f'" fill="{GOLD}" />')
    # cửa sổ kính, ánh vàng, kệ bánh
    wx, wy, ww, wh = sx + 40, aw_y + 110, sw * 0.58, sh * 0.48
    body.append(rr(wx, wy, ww, wh, 8, "url(#shop)"))
    body.append(f'<ellipse cx="{wx+ww/2}" cy="{wy+wh/2}" rx="{ww*0.6}" ry="{wh*0.7}" fill="url(#warm)" opacity=".55"/>')
    for k, yy in enumerate([wy + wh * 0.38, wy + wh * 0.72]):
        body.append(rr(wx + 16, yy + 18, ww - 32, 8, 3, "#7a4a1c"))
        for j in range(6):
            body.append(bread(wx + 60 + j * (ww - 100) / 5, yy + 8, 0.42, (j + k) % 3))
    body.append(f'<path d="M{wx} {wy} l{ww*0.35} {wh} M{wx+ww*0.25} {wy} l{ww*0.3} {wh*0.7}" stroke="#fff" stroke-width="10" opacity=".06"/>')
    # cửa + bảng MỞ CỬA
    dx, dy, dw, dh = wx + ww + 40, aw_y + 100, sw - (wx - sx) - ww - 80, sh - (aw_y - sy) - 100
    body.append(rr(dx, dy, dw, dh, 8, "#2b2433", f'stroke="{GOLD}" stroke-width="3"'))
    body.append(rr(dx + 16, dy + 16, dw - 32, dh * 0.5, 6, "url(#shop)"))
    body.append(rr(dx + dw / 2 - 52, dy + 40, 104, 40, 8, "#0f0e13", f'stroke="{GOLD2}" stroke-width="2"'))
    body.append(t(dx + dw / 2, dy + 67, "MỞ CỬA", 18, GOLD2, 800, "middle", 2))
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
<linearGradient id="shop" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffcf7c"/><stop offset=".6" stop-color="#e79a3c"/><stop offset="1" stop-color="#8a4f1a"/></linearGradient>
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
             + t(0, 26, "tiembanhmay.vn", 26, "#fff", 700, "middle")
             + "</g></g>")
    # sổ tay tài liệu
    nx, ny = w * 0.06, h * 0.08
    b.append(f'<g transform="rotate(5 {nx+200} {ny+260})">'
             + rr(nx + 10, ny + 14, 400, 520, 18, "#000", 'opacity=".45" filter="url(#blur8)"')
             + rr(nx, ny, 400, 520, 18, "#1b1a20", f'stroke="{GOLD}" stroke-width="2"')
             + rr(nx, ny, 36, 520, 14, "#121116")
             + t(nx + 220, ny + 150, "TÀI LIỆU", 34, GOLD2, 800, "middle", 6)
             + t(nx + 220, ny + 194, "BÀN GIAO", 34, GOLD2, 800, "middle", 6)
             + f'<path d="M{nx+120} {ny+232} h200" stroke="{GOLD}" stroke-width="2"/>'
             + "".join(t(nx + 120, ny + 290 + i * 46, s, 22, "#d8d4cc", 500) + f'<path d="M{nx+92} {ny+282+i*46} l8 8 l14 -16" stroke="{GOLD}" stroke-width="4" fill="none"/>'
                       for i, s in enumerate(["Quyền quản trị", "Hướng dẫn cập nhật", "Tên miền &amp; hosting", "Form khách hàng"]))
             + "</g>")
    # điện thoại hiển thị thông báo khách mới
    phx, phy = w * 0.68, h * 0.6
    b.append(f'<g transform="translate({phx} {phy}) rotate(12)">'
             + rr(8, 12, 230, 380, 34, "#000", 'opacity=".5" filter="url(#blur8)"')
             + rr(0, 0, 230, 380, 34, "#26262c") + rr(10, 10, 210, 360, 26, "#0f1016")
             + rr(24, 60, 182, 86, 16, "#1d1c24", f'stroke="{GOLD}" stroke-width="1.5"')
             + t(40, 92, "Khách mới", 18, GOLD2, 700) + t(40, 124, "Đặt 2 bánh kem", 16, "#e8e4da")
             + rr(24, 160, 182, 86, 16, "#1d1c24") + t(40, 192, "Khách mới", 18, GOLD2, 700) + t(40, 224, "Hỏi giờ mở cửa", 16, "#e8e4da")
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
             + rr(0, 0, 520, 330, 24, "#141318", f'stroke="{GOLD}" stroke-width="2"')
             + t(40, 64, "GIẤY BÀN GIAO", 18, GOLD, 700, "start", 5)
             + t(40, 118, "Chủ sở hữu: Bạn", 40, "#fff", 800)
             + "".join(f'<path d="M44 {164+i*44} l9 9 l17 -19" stroke="{GOLD}" stroke-width="4" fill="none"/>' + t(84, 182 + i * 44, s, 24, "#dcd7cd", 500)
                       for i, s in enumerate(["Tên miền đứng tên bạn", "Toàn quyền nội dung", "Tài liệu &amp; mật khẩu quản trị"]))
             + "</g>")
    b.append(rr(0, 0, w, h, 0, "url(#vig)"))
    defs = COMMON_DEFS + """<radialGradient id="velvet" cx=".5" cy=".45" r=".8"><stop stop-color="#2a1c10"/><stop offset=".6" stop-color="#140e0a"/><stop offset="1" stop-color="#070605"/></radialGradient>"""
    return svg(w, h, "".join(b), defs)


# ---------------------------------------------------------------- Màn hình website (khách hàng giả định Mây Bakery)
def mini_site(x, y, w, h, mode="final"):
    """Trang chủ Mây Bakery thu nhỏ trong khung (x, y, w, h). mode: wire | gray | final."""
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
        g.append(box(60, 40, 220, 50, 10, ""))
    elif gray:
        g.append(rr(60, 44, 200, 40, 10, "#3a3a42"))
    else:
        g.append(cloud_logo(60, 40, 1.4))
    for i in range(4):
        g.append(box(740 + i * 160, 52, 110, 24, 8, "#2a2930") if (wire or gray) else t(740 + i * 160, 74, ["Bánh mì", "Bánh kem", "Câu chuyện", "Cửa hàng"][i], 24, "#d6d2c8", 500))
    g.append(box(1390, 36, 160, 60, 14, GOLD))
    if not (wire or gray):
        g.append(t(1470, 76, "Đặt bánh", 24, INK, 800, "middle"))
    # hero
    if wire:
        g += [box(80, 200, 640, 70, 8, ""), box(80, 290, 560, 70, 8, ""), box(80, 400, 520, 26, 6, ""), box(80, 440, 480, 26, 6, ""), box(80, 520, 230, 76, 16, ""), box(330, 520, 230, 76, 16, ""), box(800, 160, 720, 460, 24, "")]
        g.append('<path d="M800 160 L1520 620 M1520 160 L800 620" stroke="#e9be57" stroke-width="2" opacity=".6"/>')
    elif gray:
        g += [rr(80, 200, 640, 64, 10, "#4a4a52"), rr(80, 284, 540, 64, 10, "#4a4a52"), rr(80, 400, 520, 22, 6, "#34343a"), rr(80, 440, 470, 22, 6, "#34343a"), rr(80, 520, 230, 76, 16, "#56565e"), rr(330, 520, 230, 76, 16, "#3a3a42"), rr(800, 160, 720, 480, 24, "#2c2c33")]
    else:
        g.append(t(80, 262, "Bánh mới ra lò", 78, "#fff", 800))
        g.append(t(80, 352, "mỗi sáng.", 78, GOLD2, 800))
        g.append(t(80, 420, "Nướng tại tiệm từ 5 giờ sáng, giao trong", 28, "#bdb8ae"))
        g.append(t(80, 460, "khu vực Cà Mau. Đặt trước qua Zalo.", 28, "#bdb8ae"))
        g.append(rr(80, 520, 250, 76, 18, GOLD) + t(205, 568, "Đặt bánh ngay", 26, INK, 800, "middle"))
        g.append(rr(350, 520, 220, 76, 18, "none", 'stroke="#55525c" stroke-width="2"') + t(460, 568, "Xem thực đơn", 26, "#fff", 600, "middle"))
        # ảnh hero: góc cửa hàng
        g.append(f'<clipPath id="hc{int(x)}{int(y)}"><rect x="800" y="160" width="720" height="480" rx="26"/></clipPath>')
        g.append(f'<g clip-path="url(#hc{int(x)}{int(y)})"><rect x="800" y="160" width="720" height="480" fill="#e8a24a"/>'
                 f'<circle cx="1160" cy="330" r="380" fill="#ffd690" opacity=".6"/>'
                 f'<rect x="800" y="470" width="720" height="40" fill="#7a4a1c"/>'
                 + "".join(bread(880 + j * 125, 460, 0.9, j % 3) for j in range(6))
                 + "".join(bread(880 + j * 125, 600, 0.9, (j + 1) % 3) for j in range(6))
                 + "</g>")
    # sản phẩm
    for k in range(3):
        bx = 80 + k * 490
        if wire:
            g.append(box(bx, 700, 440, 260, 20, ""))
        elif gray:
            g.append(rr(bx, 700, 440, 260, 20, "#2c2c33"))
        else:
            g.append(rr(bx, 700, 440, 260, 20, "#1b1a21") + rr(bx, 700, 440, 160, 20, "#f0b866") + bread(bx + 220, 785, 1.5, k)
                     + t(bx + 30, 905, ["Bánh mì bơ tỏi", "Croissant bơ Pháp", "Bánh kem dâu"][k], 30, "#fff", 700)
                     + t(bx + 30, 942, "Đặt trước 1 ngày", 22, "#a7a29a"))
    g.append("</g>")
    return "".join(g)


def site_screen(mode="final", w=1600, h=1000, overlay=""):
    body = mini_site(0, 0, w, h, mode)
    if overlay == "test":
        body += (rr(1020, 560, 520, 380, 24, "#121116", f'stroke="{GOLD}" stroke-width="3"') + t(1060, 620, "KIỂM TRA TRƯỚC KHI LÊN MẠNG", 22, GOLD, 700, "start", 2)
                 + "".join(f'<path d="M1064 {670+i*62} l12 12 l22 -26" stroke="{GOLD}" stroke-width="6" fill="none"/>' + t(1112, 690 + i * 62, s, 30, "#fff", 600)
                           for i, s in enumerate(["Tốc độ tải trang", "Hiển thị trên điện thoại", "Form gửi được", "Nút Zalo hoạt động"])))
    if overlay == "live":
        body += (rr(560, 112, 480, 64, 32, "#14321f", 'stroke="#4ade80" stroke-width="2"') + '<circle cx="600" cy="144" r="10" fill="#4ade80"/>'
                 + t(626, 154, "Đã lên mạng · tiembanhmay.vn", 26, "#d9fbe5", 700))
    return svg(w, h, body, COMMON_DEFS)


def phone_frame(content, w=600, h=1280, status_dark=True):
    return svg(w, h, rr(0, 0, w, h, 0, INK if status_dark else "#f4f1ea") + t(40, 48, "9:41", 24, "#fff" if status_dark else "#111", 700)
               + rr(w - 96, 30, 52, 22, 6, "none", f'stroke="{"#fff" if status_dark else "#111"}" stroke-width="2"') + content, COMMON_DEFS)


def phone_good():
    c = [cloud_logo(36, 84, 1.0), rr(470, 82, 94, 44, 12, GOLD), t(517, 112, "Đặt", 20, INK, 800, "middle"),
         t(36, 220, "Bánh mới ra lò", 52, "#fff", 800), t(36, 282, "mỗi sáng.", 52, GOLD2, 800),
         t(36, 340, "Nướng tại tiệm từ 5 giờ sáng.", 24, "#bdb8ae"),
         rr(36, 380, 528, 300, 24, "#e8a24a") + "".join(bread(110 + j * 130, 520, 0.85, j % 3) for j in range(4)) + "".join(bread(110 + j * 130, 620, 0.85, (j + 2) % 3) for j in range(4)),
         rr(36, 720, 528, 84, 20, GOLD) + t(300, 772, "Đặt bánh qua Zalo", 28, INK, 800, "middle"),
         rr(36, 824, 528, 84, 20, "none", 'stroke="#55525c" stroke-width="2"') + t(300, 876, "Gọi 0900 000 000", 26, "#fff", 600, "middle"),
         rr(36, 940, 256, 300, 20, "#1b1a21") + rr(36, 940, 256, 170, 20, "#f0b866") + bread(164, 1030, 1.1, 1) + t(56, 1160, "Croissant bơ", 24, "#fff", 700),
         rr(308, 940, 256, 300, 20, "#1b1a21") + rr(308, 940, 256, 170, 20, "#f0b866") + bread(436, 1030, 1.1, 2) + t(328, 1160, "Bánh kem dâu", 24, "#fff", 700)]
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
        c.append(f'<g transform="scale(.42)">{mini_site(0, 0, 1600, 2000, "final")[0:]}</g>')
        c.append(rr(250, 260, 600, 120, 10, "#1b1a21", 'stroke="#ef4444" stroke-width="3"'))
        c.append(t(270, 330, "Chữ quá nhỏ, phải phóng to mới đọc được…", 22, "#ccc"))
        c.append(f'<path d="M560 0 v{1280}" stroke="#ef4444" stroke-width="4" stroke-dasharray="16 12"/>')
        c.append(rr(380, 520, 260, 90, 14, GOLD, 'transform="rotate(8 500 560)"') + t(500, 575, "Đặt bá", 30, INK, 800, "middle"))
        c.append(rr(60, 900, 420, 60, 10, "#2a2930") + rr(140, 930, 420, 60, 10, "#3a3942"))
        c.append(t(300, 1180, "↔", 140, "#ef4444", 800, "middle", 0, 0.9))
    else:
        c += [cloud_logo(36, 84, 1.0), t(36, 220, "Về chúng tôi", 44, "#fff", 800)]
        for i in range(19):
            c.append(rr(36, 260 + i * 38, 528 - (i * 37) % 120, 14, 6, "#2e2d35"))
        c.append(rr(36, 1010, 528, 120, 16, "none", 'stroke="#55525c" stroke-dasharray="10 8" stroke-width="2"') + t(300, 1082, "Liên hệ ở đâu?", 30, "#8f8a96", 700, "middle"))
        c.append(t(300, 1230, "∅", 70, "#e9be57", 800, "middle", 0, 0.9))
    return phone_frame("".join(c))


def phone_landing():
    c = [rr(0, 70, 600, 620, 0, "url(#warm)", 'opacity=".5"'), t(300, 170, "MÙA TRUNG THU 2026", 22, GOLD, 700, "middle", 6),
         t(300, 250, "Hộp bánh", 64, "#fff", 800, "middle"), t(300, 322, "Trăng Vàng", 64, GOLD2, 800, "middle"),
         f'<circle cx="300" cy="500" r="130" fill="url(#gold)"/><circle cx="300" cy="500" r="100" fill="none" stroke="#7a4a10" stroke-width="6"/>'
         + "".join(f'<circle cx="{300+math.cos(a)*70:.0f}" cy="{500+math.sin(a)*70:.0f}" r="10" fill="#7a4a10"/>' for a in [i * 0.785 for i in range(8)]),
         t(300, 730, "Còn 12 ngày · Đặt trước để giữ hộp", 24, "#d8d4cc", 500, "middle"),
         rr(40, 790, 520, 100, 24, GOLD) + t(300, 853, "Đặt ngay qua Zalo", 32, INK, 800, "middle"),
         ]
    for i, s in enumerate(["Nhân trứng muối, hạt sen", "Hộp quà in tên công ty", "Giao tận nơi tại Cà Mau"]):
        c.append(f'<path d="M50 {955+i*70} l10 10 l20 -24" stroke="{GOLD}" stroke-width="5" fill="none"/>' + t(96, 972 + i * 70, s, 26, "#fff", 500))
    return phone_frame("".join(c))


def phone_chat():
    c = [rr(0, 70, 600, 110, 0, "#17161c"), '<circle cx="74" cy="125" r="34" fill="url(#gold)"/>', t(74, 136, "PK", 26, INK, 900, "middle"),
         t(124, 118, "Phúc Khánh Digital", 26, "#fff", 700), t(124, 150, "Đang hoạt động", 18, "#4ade80", 500)]
    msgs = [(1, "Chào bạn, mình có tiệm bánh, muốn làm website ạ"), (0, "Dạ chào anh/chị! Anh/chị gửi link fanpage để bên mình xem trước nhé"), (1, "facebook.com/tiembanhmay"), (0, "Dạ bên mình gửi góp ý trong hôm nay ạ")]
    y = 240
    for me, s in msgs:
        lines = [s[i:i + 26] for i in range(0, len(s), 26)]
        hh = 30 + len(lines) * 36
        bx = 180 if me else 36
        c.append(rr(bx, y, 384, hh, 26, GOLD if me else "#24232b"))
        for k, ln in enumerate(lines):
            c.append(t(bx + 24, y + 44 + k * 36, ln, 24, INK if me else "#fff", 500))
        y += hh + 26
    c.append(rr(36, 1150, 528, 80, 40, "#1d1c24") + t(70, 1200, "Nhập tin nhắn…", 24, "#77737e"))
    return phone_frame("".join(c))


def blank_phone():
    c = [rr(36, 120, 528, 70, 35, "#1d1c24") + t(70, 165, "tiembanhmay.vn", 26, "#8f8a96"),
         f'<circle cx="300" cy="560" r="110" fill="none" stroke="{GOLD}" stroke-width="16"/><path d="M380 640 l110 110" stroke="{GOLD}" stroke-width="26" stroke-linecap="round"/>',
         t(300, 860, "Không tìm thấy", 44, "#fff", 800, "middle"), t(300, 914, "trang web này", 44, "#fff", 800, "middle"),
         t(300, 990, "Khách tìm bạn nhưng không thấy gì.", 24, "#8f8a96", 500, "middle")]
    return phone_frame("".join(c))


def tablet_catalog(w=960, h=1280):
    c = [rr(0, 0, w, h, 0, INK), cloud_logo(40, 50, 1.1), rr(700, 46, 220, 56, 14, GOLD), t(810, 83, "Giỏ hàng (2)", 22, INK, 800, "middle"),
         t(40, 200, "Thực đơn hôm nay", 56, "#fff", 800)]
    chips = ["Tất cả", "Bánh mì", "Bánh kem", "Bánh ngọt"]
    for i, s in enumerate(chips):
        c.append(rr(40 + i * 200, 240, 180, 54, 27, GOLD if i == 0 else "#1d1c24") + t(130 + i * 200, 275, s, 22, INK if i == 0 else "#d8d4cc", 600, "middle"))
    names = ["Bánh mì bơ tỏi", "Croissant bơ", "Bánh kem dâu", "Bánh mì hoa cúc", "Bông lan trứng muối", "Tart trứng"]
    for k in range(6):
        cx_, cy_ = 40 + (k % 2) * 450, 340 + (k // 2) * 300
        c.append(rr(cx_, cy_, 430, 280, 22, "#1b1a21") + rr(cx_, cy_, 430, 170, 22, "#f0b866") + bread(cx_ + 215, cy_ + 90, 1.4, k % 3)
                 + t(cx_ + 24, cy_ + 214, names[k], 28, "#fff", 700) + t(cx_ + 24, cy_ + 252, "Đặt trước", 22, GOLD, 600)
                 + rr(cx_ + 350, cy_ + 214, 56, 48, 14, GOLD) + t(cx_ + 378, cy_ + 248, "+", 32, INK, 800, "middle"))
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

// Poster tĩnh "giải phẫu website": hiện khi chưa có / không dùng 3D (giảm chuyển động, không WebGL,
// tiết kiệm dữ liệu). Chỉ dùng token màu qua CSS, không ảnh ngoài.
export function HeroPoster() {
  const block = "fill-elevated stroke-line-accent";
  return (
    <svg viewBox="0 0 600 500" aria-hidden="true" className="hero-poster pointer-events-none absolute right-0 top-[58%] hidden w-[38%] max-w-[540px] -translate-y-1/2 lg:block">
      <g transform="translate(20 64) skewY(-4)">
        <rect x="0" y="0" width="560" height="392" rx="18" className="fill-surface stroke-line-strong" strokeWidth="1.5" />
        <rect x="28" y="24" width="504" height="20" rx="8" className={block} />
        <rect x="28" y="80" width="280" height="30" rx="10" className="fill-fg" opacity=".9" />
        <rect x="28" y="122" width="205" height="30" rx="10" className="fill-fg" opacity=".9" />
        <rect x="28" y="168" width="240" height="11" rx="5" className="fill-fg-3" />
        <rect x="28" y="200" width="112" height="34" rx="9" className="fill-accent" />
        <rect x="336" y="72" width="186" height="145" rx="12" className={block} />
        <circle cx="478" cy="108" r="16" className="fill-accent" />
        {[28, 200, 372].map((x) => (
          <rect key={x} x={x} y="262" width="160" height="88" rx="12" className={block} />
        ))}
        <rect x="28" y="364" width="504" height="12" rx="5" className="fill-fg-3" opacity=".6" />
      </g>
    </svg>
  );
}

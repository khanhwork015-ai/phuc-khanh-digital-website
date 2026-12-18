// Tách chữ thành từng từ để làm hiệu ứng (render sẵn ở server nên không nháy, không đổi bố cục).
// Trình đọc màn hình vẫn đọc như câu bình thường: mỗi từ là span chữ thật, khoảng trắng giữ nguyên.
export function Words({ text, className }: { text: string; className?: string }) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <span className={className} style={{ "--wn": words.length } as React.CSSProperties}>
      {words.map((w, i) => (
        <span key={i}>
          <span className="w"><span className="wi" style={{ "--wi": i } as React.CSSProperties}>{w}</span></span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}

/** Nhãn nhỏ hiện như đang gõ (độ dài tính theo số ký tự). */
export function Typed({ text }: { text: string }) {
  return (
    <span className="typed" style={{ "--n": [...text].length } as React.CSSProperties}>
      <span className="typed-text">{text}</span>
    </span>
  );
}

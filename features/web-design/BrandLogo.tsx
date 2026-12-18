// Logo gốc lấy từ phuckhanh.digital (/brand/logo-mark*.svg, /brand/logo-wordmark*.svg), không chỉnh sửa.
// Bản nền tối / nền sáng đổi theo theme bằng lớp logo-dark / logo-light.
/* eslint-disable @next/next/no-img-element */
export function BrandLogo({ alt }: { alt: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <img src="/brand/logo-mark.svg" alt="" width={612} height={530} className="logo-dark h-10 w-auto" />
      <img src="/brand/logo-mark-light.svg" alt="" width={612} height={530} className="logo-light h-10 w-auto" />
      <img src="/brand/logo-wordmark.svg" alt={alt} width={1012} height={168} className="logo-dark h-[26px] w-auto" />
      <img src="/brand/logo-wordmark-light.svg" alt={alt} width={1012} height={168} className="logo-light h-[26px] w-auto" />
    </span>
  );
}

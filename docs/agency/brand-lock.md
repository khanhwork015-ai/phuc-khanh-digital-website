# Brand lock (D03) — PROVISIONAL

- Nguồn: CSS đã biên dịch + computed style của https://phuckhanh.digital/ (quan sát 2026-12-17, file `/_next/static/css/998b903082f90d10.css`, Tailwind v4.3.5).
- Mức tin cậy: ưu tiên thấp nhất theo MASTER_PLAN §02 (chưa có design token nguồn/file:line). Không thêm màu mới khi chưa có CD + PO duyệt.
- Logo: PO cung cấp 3 file PNG 1536×1024 ngày 2026-12-17, lưu nguyên bản ở `brand/original/`:
  - `pkd-logo-original.png` (có nền)
  - `pkd-logo-transparent-for-dark-bg.png` (nền trong suốt, chữ bạc → dùng cho theme tối)
  - `pkd-logo-transparent-for-light-bg.png` (nền trong suốt, chữ đen → dùng cho theme sáng)
  - Bản web `public/brand/logo-on-{dark,light}.png`: chỉ cắt lề trong suốt + thu về 480px, không chỉnh màu/hình.
  - Chưa có bản SVG vector: logo nhiều chi tiết 3D, ở kích thước nhỏ (header 56px) chữ "PHÚC KHÁNH DIGITAL" khó đọc → cần CD/PO quyết định có làm bản rút gọn (chỉ biểu tượng chuông PK) cho kích thước nhỏ không.
  - Chưa đối chiếu từng chi tiết với `/brand/logo-mark.svg` đang dùng trên phuckhanh.digital.

## Token màu (giữ đúng tên biến production)

| Token | Dark (mặc định) | Light (`[data-theme=light]`) | Vai trò quan sát |
|---|---|---|---|
| --color-canvas | #09090b | #f4f3ee | nền trang |
| --color-surface | #111113 | #ffffff | card |
| --color-elevated | #18181b | #e8e5dd | lớp nổi |
| --color-line | #ffffff14 | #18181b24 | viền |
| --color-line-strong | #ffffff29 | #18181b47 | viền đậm |
| --color-line-accent | #e9be5759 | #a162076b | viền nhấn |
| --color-fg | #fafafa | #111113 | chữ chính |
| --color-fg-2 | #a1a1aa | #3f3f46 | chữ phụ |
| --color-fg-3 | #8e8e98 | #52525b | chữ mờ |
| --color-ivory | #f8ecde | #78350f | nhấn ấm |
| --color-accent | #e9be57 | #a16207 | màu brand nhấn (vàng) |
| --color-accent-hover | #f2ce72 | #854d0e | hover |
| --color-accent-muted | #e9be5724 | #a1620721 | nền nhấn nhạt |

`meta theme-color`: #F7F6F2 (light) / #09090B (dark) — #F7F6F2 lệch canvas light; giữ nguyên, ghi vào câu hỏi mở.

## Contrast (WCAG)

PASS AA cho mọi cặp chữ/nền chính, **trừ** light accent #a16207 trên canvas #f4f3ee = 4.43:1 → chỉ dùng cho chữ ≥ 24px hoặc ≥ 18.66px đậm, hoặc đặt trên surface #fff (4.92:1). Quy tắc này là ràng buộc cho FE, không đổi màu.

## Typography

- Sans: Be Vietnam Pro 400/500/600/700 (next/font, subset `vietnamese` + `latin`). Mono: IBM Plex Mono 400/500/600.
- Thang chữ quan sát: body 16px; H1 trang chủ 57.6px/700. Thang mới do CD đề xuất ở G2, phải giữ hai họ font này.

## Khác

- Bo góc Tailwind mặc định (sm .25rem → 2xl 1rem); spacing 0.25rem; theme dark mặc định với toggle light.
- Giọng văn: "bạn / chúng tôi" (quan sát trang chủ).

## Câu hỏi mở cho PO

1. File logo gốc (SVG) và brand guideline nếu có.
2. Lý do theme-color #F7F6F2.

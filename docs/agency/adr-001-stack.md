# ADR-001 — Stack và vị trí xây dựng (S03)

- Trạng thái: ACCEPTED theo DEC-003/DEC-004 · Ngày 2026-12-17 · TL: Claude Opus

## Bối cảnh
Site production phuckhanh.digital chạy Next.js App Router + Tailwind v4.3.5, server LiteSpeed, có `/api/leads` (G0 report §2). Source của nó không có trong repo được cấp. PO muốn làm mới /thiet-ke-website.

## Quyết định
1. Dự án Next.js độc lập ở **thư mục gốc repo** này, cùng stack với production để có thể gộp route/component sau.
2. Phiên bản (npm registry 2026-12-17, pin chính xác trong lockfile): next 16.5.3, react 19.3.1, tailwindcss 4.3.5 (trùng production), TypeScript strict, zod 4.6.7, libphonenumber-js 1.13.19. Node ≥ 22 (CI dùng 22; Node 26 LTS khi hosting hỗ trợ). Package manager: pnpm 10.
3. i18n: route tĩnh `/thiet-ke-website` và `/en/web-design` + dictionary `messages/{vi,en}.ts` (không thêm next-intl ở V1 vì chỉ 2 route; ít dependency).
4. Motion: CSS + GSAP 3.15 (lazy). 3D: three 0.187 + @react-three/fiber 9.8 (dynamic import, poster fallback). Hai mục này làm ở ticket riêng sau G2.
5. Lead API: `POST /api/leads` (Route Handler) theo `api-contract-leads.md`. Lưu trữ qua interface `LeadRepository`:
   - dev/test: SQLite file (better-sqlite3) hoặc in-memory — **không** dữ liệu thật;
   - production: PostgreSQL (Drizzle) — chọn nhà cung cấp ở G6, cần PO duyệt chi phí.
   Thông báo email qua outbox; ở dev/staging chỉ ghi log sandbox, không gửi thật.
6. Test: Vitest (unit, API), Playwright + axe (e2e/a11y). CI: GitHub Actions (lint, typecheck, test, build).
7. Cấu trúc: `app/(marketing)/thiet-ke-website`, `app/en/web-design`, `features/web-design/{sections,components}`, `messages/`, `app/api/leads`, `server/{leads,validation}`, `tests/`.

## Phương án đã loại
- Tích hợp thẳng vào source production: chưa có source (F-10). Giữ làm mục tiêu gộp sau.
- Rust/Axum: không có nhu cầu CPU-intensive; thêm điểm lỗi.
- next-intl: thừa cho 2 route.

## Rủi ro / rollback
- Hosting production chưa biết hỗ trợ Node server hay không (LiteSpeed). Nếu không, phương án: build static + API trên host riêng. Quyết định ở G6.
- Toàn bộ thay đổi trên nhánh/PR; rollback = revert PR. Không đụng domain thật.

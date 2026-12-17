# Phúc Khánh Digital — /thiet-ke-website

Trang dịch vụ Thiết kế website (VI `/thiet-ke-website`, EN `/en/web-design`). Tài liệu dự án ở `docs/agency/`, bộ quy tắc ở `PKD_Agency_Starter_Kit/`.

## Chạy

```bash
pnpm install
pnpm dev          # http://localhost:3000/thiet-ke-website
pnpm typecheck && pnpm test && pnpm build
```

- Lead API `POST /api/leads` (hợp đồng: `docs/agency/api-contract-leads.md`). Dev dùng kho trong bộ nhớ; production chặn kho này cho tới khi có PostgreSQL (ADR-001).
- Mặc định `noindex`. Chỉ đặt `PKD_ALLOW_INDEXING=true` khi PO duyệt release.
- Không deploy, không đổi DNS, không gửi email thật khi chưa có PO duyệt.

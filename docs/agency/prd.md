# PRD — /thiet-ke-website (S01)

- Trạng thái: DRAFT v1 · Tác giả: BA (Claude Opus) · Base SHA `f73b341` · Nguồn: MASTER_PLAN §01–05, §11–12, G0 report
- Quy ước: claim/số liệu/giá chưa có nguồn = `NEEDS_APPROVAL`; không suy diễn.

## 1. Persona & JTBD (từ MASTER_PLAN §03, chưa phỏng vấn thật)

| ID | Persona | Job-to-be-done |
|---|---|---|
| P-A | Chủ cửa hàng/SME chưa có website | "Tôi cần hiện diện đáng tin và biết phạm vi/chi phí trước khi quyết" |
| P-B | Doanh nghiệp có web lỗi thời | "Tôi cần biết web mình hỏng ở đâu và sửa gì trước" |
| P-C | Người phụ trách marketing | "Tôi cần landing page chiến dịch có tracking và bàn giao rõ" |

## 2. Funnel

Vào trang → hiểu vấn đề → hình dung giải pháp → xem đầu ra → tin tưởng → gửi link/brief (form) hoặc Zalo → tư vấn → lead đủ điều kiện.

## 3. Route

| Locale | Route | Canonical | Ghi chú |
|---|---|---|---|
| vi | `/thiet-ke-website` | self | VI canonical |
| en | `/en/web-design` | self | hreflang vi/en/x-default(=vi) |

## 4. Yêu cầu chức năng

| ID | Yêu cầu | Ưu tiên |
|---|---|---|
| FR-01 | 10 section: Hero, Problem, Interactive audit, Service fit (3 nhóm), Deliverables, Process, Trust, FAQ, Contact, Footer | P0 |
| FR-02 | 1 CTA chính mỗi section; CTA chính "Gửi link nhận góp ý qua Zalo" tới `https://zalo.me/0886684778` (NEEDS_APPROVAL: PO xác nhận kênh chính thức) | P0 |
| FR-03 | Form lead: name (tuỳ chọn ≤100), phone (bắt buộc, số VN/+84), websiteUrl (tuỳ chọn, http/https ≤2048, nhận cả link fanpage), service enum business/landing/catalog/unsure, message ≤2000, consent bắt buộc, honeypot | P0 |
| FR-04 | Form chỉ báo thành công sau khi server ghi bền vững (201); lỗi giữ dữ liệu đã nhập để thử lại; chống gửi trùng bằng idempotency key | P0 |
| FR-05 | Interactive audit (S03): người dùng chọn tình trạng hiện tại → nhận checklist gợi ý tĩnh; **không** fetch URL của khách ở V1 | P1 |
| FR-06 | Chuyển ngôn ngữ VI/EN giữ section hiện tại, không mất draft form (chỉ trong memory) | P1 |
| FR-07 | Hero 3D "website anatomy" lazy-load, có poster tĩnh fallback và nhánh no-WebGL | P1 |
| FR-08 | Motion: không scroll-hijack, tôn trọng `prefers-reduced-motion` | P1 |
| FR-09 | Theme dark mặc định + light, dùng token brand-lock | P0 |
| FR-10 | Trust: chỉ hiển thị case/logo khách có bằng chứng; nếu chưa có thì hiển thị quy trình + cam kết bàn giao (NEEDS_APPROVAL) | P0 |
| FR-11 | FAQ dạng accordion semantic; nội dung giá/thời hạn = NEEDS_APPROVAL | P1 |

## 5. Phi chức năng

| ID | Yêu cầu |
|---|---|
| NFR-01 | Hiệu năng lab (mobile, median 3 lần): LCP ≤ 2.5s, TBT ≤ 200ms, CLS ≤ 0.1; JS route ban đầu ≤ 180KB gzip (không tính scene 3D) |
| NFR-02 | WCAG 2.2 AA: keyboard, focus-visible, label/aria-describedby, live region cho trạng thái form, contrast theo brand-lock |
| NFR-03 | SEO: 1 H1, title/meta riêng VI/EN, canonical, hreflang, OG; staging noindex |
| NFR-04 | Bảo mật: validate server (Zod), rate limit, body limit, không log PII, secret chỉ ở server |
| NFR-05 | Không gửi PII vào analytics/URL/localStorage |

## 6. User stories (Given/When/Then) → test

| Story | Given/When/Then | Test |
|---|---|---|
| US-01 | Given khách ở mobile 390px, When mở trang, Then thấy H1 + CTA chính trong viewport đầu | T01, T10 |
| US-02 | Given form hợp lệ, When gửi, Then nhận 201 và thông báo thành công; lead có trong DB | T02 |
| US-03 | Given số điện thoại sai, When gửi, Then lỗi cạnh trường, không mất dữ liệu đã nhập | T03 |
| US-04 | Given bấm gửi 2 lần/thử lại cùng key, When server nhận, Then chỉ 1 bản ghi | T04 |
| US-05 | Given server lỗi tạm thời (503), When gửi, Then báo lỗi + cho thử lại, không báo thành công | T05 |
| US-06 | Given chưa tick consent, When gửi, Then bị chặn ở client và server | T06 |
| US-07 | Given đang điền form ở VI, When chuyển EN, Then dữ liệu còn nguyên | T07 |
| US-08 | Given reduced-motion bật hoặc không có WebGL, When tải trang, Then không animation lớn, thấy poster | T08, T12 |
| US-09 | Given dùng bàn phím, When tab qua trang, Then mọi điều khiển tới được và có focus rõ | T11 |
| US-10 | Given bot điền honeypot hoặc gửi quá nhanh/nhiều, When gửi, Then bị từ chối (429/silently dropped) | T09 |

## 7. Câu hỏi / NEEDS_APPROVAL

- Bảng giá, thời gian triển khai, phạm vi hỗ trợ Cà Mau/từ xa.
- Case study/khách hàng thật được phép nêu.
- Định nghĩa "lead đủ điều kiện".
- Chính sách quyền riêng tư + thời gian lưu dữ liệu lead.
- Nhà cung cấp email thông báo và DB/hosting cho bản production.

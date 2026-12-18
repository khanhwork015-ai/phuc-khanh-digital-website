# 00 — Charter /thiet-ke-website (D01)

- Trạng thái: ACTIVE theo DEC-003 · Base SHA: `f73b341`
- Mục tiêu: trang dịch vụ flagship **Thiết kế website** của Phúc Khánh Digital, giúp khách hiểu dịch vụ trong vài giây và gửi link website/fanpage hoặc brief để được tư vấn (MASTER_PLAN §01).
- North star: số lead đủ điều kiện được tư vấn viên xác nhận. Phụ: tỉ lệ form lưu thành công, tỉ lệ click Zalo (không tính là lead).
- Phạm vi V1 (theo kit, PO chưa cắt): landing VI + EN, 3D có fallback, form lưu server, đo lường không PII, SEO, a11y WCAG 2.2 AA, staging có auth/noindex.
- Ngoài phạm vi: CRM tự xây, thanh toán, chatbot, CMS mới, microservices.
- Ràng buộc: không bịa case/khách hàng/số liệu/giá; claim chưa có nguồn gắn `NEEDS_APPROVAL`. Không deploy domain thật, không đổi DNS, không gửi email thật.

## Gate state

| Gate | Trạng thái | Ghi chú |
|---|---|---|
| G0 | PASS có điều kiện (PO uỷ quyền DEC-003) | Mở: source site đang chạy (F-10), brand-lock PROVISIONAL |
| G1 | IN_PROGRESS | PRD, ADR, API contract, event dictionary trong thư mục này |
| G2–G6 | TODO | |

## Owner

PO: Phúc Khánh (duyệt brand, scope, privacy, release). PM/BA/TL: Claude Opus. FE/BE/DevOps: Claude Sonnet theo ticket. Review độc lập: session/model khác (chưa chạy).

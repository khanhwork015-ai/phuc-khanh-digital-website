# Việc phải xong trước khi lên trang thật (G6)

PO đồng ý để các mục dưới ở dạng nháp/placeholder trong giai đoạn build (2026-12-17).

| # | Việc | Ở đâu | Người làm |
|---|---|---|---|
| L-01 | Tên pháp lý, địa chỉ, mã số thuế | `messages/privacy.ts` mục 1 | PO |
| L-02 | Nhà cung cấp hosting/DB và quốc gia đặt máy chủ; dịch vụ email | `messages/privacy.ts` mục 5 | PO + DevOps |
| L-03 | Thời gian lưu dữ liệu (đề xuất 12 tháng) | `messages/privacy.ts` mục 6 | PO |
| L-04 | Luật sư rà soát chính sách quyền riêng tư; đổi `CONSENT_VERSION` khi duyệt | `server/validation.ts` | PO |
| L-05 | Logo rút gọn (chỉ chuông PK) cho kích thước nhỏ, nếu có | `public/brand/` | PO/CD |
| L-06 | Case khách hàng thật theo `case-study-checklist.md` (đang ẩn) | section Trust | PO |
| L-07 | Xác nhận cam kết dịch vụ: services.includes, deliverables, process, trust.points | `messages/vi.ts`, `en.ts` | PO |
| L-08 | Bỏ dòng "Bản nháp nội bộ" ở header | `messages/*.ts` `draftNotice` | ĐÃ XONG 2026-12-18 (PO yêu cầu xoá, PR mobile-muot-hon) |
| L-09 | PostgreSQL production + gửi thông báo lead | ADR-001 | BE/DevOps |
| L-10 | Bật index (`PKD_ALLOW_INDEXING=true`) chỉ khi PO duyệt release | env | DevOps |

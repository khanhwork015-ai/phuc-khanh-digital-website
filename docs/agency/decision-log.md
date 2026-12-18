# Decision log

| ID | Ngày | Quyết định | Người quyết | Nguồn |
|---|---|---|---|---|
| DEC-001 | 2026-12-17 | Repo dự án: `khanhwork015-ai/phuc-khanh-digital-website`; thư mục local `D:\PhucKhanhStudio\Project\Landing Page - Phúc Khánh Digital Website` (cùng nội dung, HEAD `f73b341`) | PO (Phúc Khánh) | Tin nhắn PO trong project chat |
| DEC-002 | 2026-12-17 | Bỏ bản demo/preview cũ, làm mới /thiet-ke-website | PO | "bỏ qua url demo đi làm 1 cái mới luôn" |
| DEC-003 | 2026-12-17 | PO uỷ quyền chạy nhanh, không hỏi lại từng bước ("cho bạn full quyền access luôn chạy turbo không cần hỏi lại"). Giới hạn vẫn giữ: không deploy domain thật, không đổi DNS, không gửi email/tin thật, không migration production, không force push | PO | Tin nhắn PO trong project chat |
| DEC-004 | 2026-12-17 | Xây /thiet-ke-website thành **dự án Next.js mới trong repo này**, đồng bộ stack + token với phuckhanh.digital để sau này gộp vào site chính. Lý do: repo và thư mục được cấp không có source site đang chạy (F-10); phương án tích hợp trực tiếp không làm được ngay. | PM chọn theo uỷ quyền DEC-003 | G0 report mục 4 |
| DEC-005 | 2026-12-17 | Brand-lock tạm lấy từ CSS production (`brand-lock.md`), trạng thái PROVISIONAL tới khi có token nguồn | PM theo DEC-003 | brand-lock.md |

Ghi chú quản trị: DEC-003 là uỷ quyền vận hành của PO, **không thay** cho 4 review độc lập + PO duyệt thật ở G5/G6 theo AGENCY_RULES. Release production vẫn cần PO duyệt riêng.

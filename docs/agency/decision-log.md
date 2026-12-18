# Decision log

| ID | Ngày | Quyết định | Người quyết | Nguồn |
|---|---|---|---|---|
| DEC-001 | 2026-12-17 | Repo dự án: `khanhwork015-ai/phuc-khanh-digital-website`; thư mục local `D:\PhucKhanhStudio\Project\Landing Page - Phúc Khánh Digital Website` (cùng nội dung, HEAD `f73b341`) | PO (Phúc Khánh) | Tin nhắn PO trong project chat |
| DEC-002 | 2026-12-17 | Bỏ bản demo/preview cũ, làm mới /thiet-ke-website | PO | "bỏ qua url demo đi làm 1 cái mới luôn" |
| DEC-003 | 2026-12-17 | PO uỷ quyền chạy nhanh, không hỏi lại từng bước ("cho bạn full quyền access luôn chạy turbo không cần hỏi lại"). Giới hạn vẫn giữ: không deploy domain thật, không đổi DNS, không gửi email/tin thật, không migration production, không force push | PO | Tin nhắn PO trong project chat |
| DEC-004 | 2026-12-17 | Xây /thiet-ke-website thành **dự án Next.js mới trong repo này**, đồng bộ stack + token với phuckhanh.digital để sau này gộp vào site chính. Lý do: repo và thư mục được cấp không có source site đang chạy (F-10); phương án tích hợp trực tiếp không làm được ngay. | PM chọn theo uỷ quyền DEC-003 | G0 report mục 4 |
| DEC-005 | 2026-12-17 | Brand-lock tạm lấy từ CSS production (`brand-lock.md`), trạng thái PROVISIONAL tới khi có token nguồn | PM theo DEC-003 | brand-lock.md |

Ghi chú quản trị: DEC-003 là uỷ quyền vận hành của PO, **không thay** cho 4 review độc lập + PO duyệt thật ở G5/G6 theo AGENCY_RULES. Release production vẫn cần PO duyệt riêng.
| DEC-006 | 2026-12-17 | Giá và thời gian: không hiển thị số, "báo giá/lịch theo từng dự án sau khi trao đổi trực tiếp" | PO | Tin nhắn PO |
| DEC-007 | 2026-12-17 | Logo: dùng 3 file PNG PO gửi (bản trong suốt nền tối/sáng theo theme) | PO | Tin nhắn PO + 3 file đính kèm |
| DEC-008 | 2026-12-17 | Case khách hàng chưa có → ẩn phần case, giữ 3 cam kết; PO thu thập theo `case-study-checklist.md` | PM theo DEC-003 | PO: "chưa rõ - hướng dẫn tôi" |
| DEC-009 | 2026-12-17 | Chính sách quyền riêng tư: PM soạn bản nháp theo Luật BVDLCN 2025 + NĐ 356/2025 tại `/chinh-sach-quyen-rieng-tu`, `/en/privacy` (noindex). Cần PO điền mục [ ] và nên nhờ luật sư rà soát | PM theo DEC-003 | PO: "chưa rõ - hướng dẫn tôi" |
| DEC-010 | 2026-12-18 | 3D theo cuộn dùng **three.js 0.187 thuần** (không thêm @react-three/fiber, GSAP, Lenis như ADR-001 dự kiến): một scene "giải phẫu website" dựng bằng hình khối + texture vẽ canvas, nạp bằng dynamic import sau khi trang vẽ xong; không model/ảnh/font ngoài. Lý do: chunk nhỏ hơn, không chiếm quyền cuộn (FR-08), dễ thay bằng GLB thật ở E06 | PM/Tech Lead theo DEC-003 | Yêu cầu PO 2026-12-18, `motion-3d-review.md` |
| DEC-011 | 2026-12-18 | Học kỹ thuật từ oryzo.ai (Lusion) ở mức nguyên lý; không sao chép code, model, ảnh, video, font, câu chữ hay bố cục nhận diện của họ | PM | Yêu cầu PO + quy tắc bản quyền |
| DEC-012 | 2026-12-18 | Làm lại trải nghiệm theo ý tưởng chủ đạo "Sợi chỉ vàng": trang web là nhân vật chính ở giữa mọi cảnh, sợi chỉ nối các chương, chương ghim bằng sticky, chữ và 3D chung một dòng thời gian, nút liên hệ hoá thành form | PM theo DEC-003 + phản hồi PO | Tin nhắn PO 2026-12-18 05:22, `motion-3d-review.md` §3 |
| DEC-013 | 2026-12-18 | Đổi nhân vật 3D từ mô hình trang web sang logo chuông PKD dựng bằng hình khối; chia vùng cố định chữ trái / 3D phải (điện thoại: 3D trên / chữ dưới) để 3D không bao giờ đè chữ; FAQ thành accordion có chuyển động | PO cho phép dùng logo (tin nhắn 05:52) + PM | `motion-3d-review.md` §6 |
| DEC-014 | 2026-12-18 | v4: bỏ logo chuông 3D, nhân vật là laptop / điện thoại / tablet có màn hình thật (ảnh tự vẽ, nội dung của chính Phúc Khánh Digital theo yêu cầu PO 07:03); vùng 3D đổi bên theo chương (Vấn đề: 3D trái, chữ phải); 3 cú zoom từ màn hình thiết bị ra ảnh nền toàn trang (Vấn đề, Bàn giao, Cam kết); 4 kiểu hiện chữ; form lưới đều nhãn ngắn; header/footer/logo theo phuckhanh.digital | PO duyệt doc "Hướng làm v4" 06:28 | `motion-3d-review.md` §7 |

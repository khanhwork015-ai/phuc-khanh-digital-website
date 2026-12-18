# E05 · Đánh giá & nâng cấp 3D, chuyển cảnh, lazyload, i18n cho /thiet-ke-website

Ngày: 2026-12-18 · Trạng thái: DRAFT, chờ 4 review độc lập + PO duyệt (G2/G3).

## 1. Tự đánh giá bản trước (base `736dab7`)

| Hạng mục | Bản trước | Bằng chứng |
|---|---|---|
| 3D / animation | **Không có 3D trong repo.** Chỉ có `transition` CSS cho nút FAQ. Trang là 10 khối chữ tĩnh xếp chồng, nền đổi màu cắt ngang. | `package.json` base không có three; `evidence/e05-motion-3d/before-1440-hero.png` |
| Chuyển cảnh giữa section | Không có: section đổi nền `bg-surface` cắt cứng, nội dung hiện ngay | như trên |
| Lazyload | Không có tài nguyên nặng để lazy (không ảnh ngoài logo, không 3D). Logo dùng `next/image` priority | `WebDesignPage.tsx` base |
| Đa ngôn ngữ | Có 2 route VI/EN, `lang` đúng, `hreflang` alternates. Thiếu: đổi ngôn ngữ mất vị trí đang đọc; nhãn đổi ngôn ngữ không nói rõ ngôn ngữ đích | `metadata.ts`, header base |
| Hiệu năng | JS gzip toàn bộ 183,8 KB (đều là Next/React + form) | đo `gzip -9` các chunk của build base |

Ghi chú: PO nhắc "một mô hình 3D xoay qua xoay lại". Repo (nhánh PR 2) không có mô hình 3D nào; có thể PO đang xem một bản khác ở máy local. Bản nâng cấp này thay thế hoàn toàn hướng "một mô hình xoay".

## 2. Học từ oryzo.ai (chỉ nguyên lý)

Nguồn công khai: trang oryzo.ai (nội dung văn bản), loạt bài "Oryzo BTS" của Lusion (blog.lusion.co, phần 2 và 3), bài giới thiệu trên discourse.threejs.org. Proxy cloud chặn tải trực tiếp oryzo.ai nên **không tải/dịch ngược mã nguồn**; không sao chép code, model, ảnh, video, font, câu chữ hay bố cục của họ.

Những nguyên lý rút ra:
1. **Sản phẩm ở trung tâm, một vật thể xuyên suốt**: cùng một đối tượng 3D đi qua mọi section và biến đổi theo nội dung, thay vì mỗi section một hiệu ứng rời.
2. **Chuyển cảnh liền mạch** (họ ghi rõ là nguyên tắc UX): không cắt khối, cảnh sau nối từ cảnh trước.
3. **Ngân sách theo thiết bị**: Lusion giảm số splat từ ~78k (desktop) xuống ~45k (mobile), dồn chi tiết vào vùng camera nhìn nhiều.
4. **Hệ màu và chữ tiết chế**: 1 họ font, 4 màu; hiệu ứng mới nổi bật.
5. **Bài học tiêu cực**: người dùng phàn nàn cuộn "quá chậm" → **không chiếm quyền cuộn** (đúng FR-08 của PRD).

Kỹ thuật tương đương PKD tự viết: three.js (Lusion cũng dùng three.js), scroll → tiến độ section → nội suy trạng thái, giảm chấn để 3D "đuổi theo" cuộn mà không khoá cuộn.

## 3. Đã làm

**Câu chuyện 3D "giải phẫu một website"** (PRD FR-07), 1 bộ khối = 1 trang web mẫu (khung, menu, tiêu đề, ảnh, nút liên hệ, 3 thẻ, footer). Mỗi section là một trạng thái:

| # | Section | Trạng thái 3D | Ý nghĩa |
|---|---|---|---|
| 01 | Hero | Trang web tách lớp theo chiều sâu, nghiêng, nút liên hệ phát sáng | Website được dựng từ nhiều lớp |
| 02 | Vấn đề | Các khối rời rạc, xoay lệch, nút liên hệ chìm | Website "chưa làm đúng việc" |
| 03 | Tự kiểm tra | Chỉ còn khung dây, tia quét chạy dọc | Soi lại từng phần |
| 04 | Dịch vụ | 3 thẻ tiến lên trước | Ba nhóm dịch vụ |
| 05 | Bàn giao | Bản hoàn chỉnh, phẳng, sạch | Thứ bạn nhận được |
| 06 | Quy trình | Tách lớp như file thiết kế, nhìn nghiêng từ trên | Làm theo từng lớp/bước |
| 07–08 | Cam kết, Hỏi đáp | Cùng nội dung bố cục lại thành màn hình điện thoại | Ưu tiên di động |
| 09 | Liên hệ | Mọi khối hội tụ thành một nút liên hệ sáng | Mọi thứ dẫn tới liên hệ |

Kịch bản nằm ở `features/web-design/scene/states.ts` (thuần dữ liệu, có test), engine ở `scene/engine.ts`.

**Chuyển cảnh**: nhãn chương `01 — Mở đầu` có vạch kẻ chạy ra; tiêu đề/thẻ hiện dần theo thứ tự khi cuộn tới; đường nối các bước quy trình; nền section là dải chuyển màu mềm thay cho khối cắt; thanh chương cố định bên trái (màn ≥1280px) để biết đang ở đâu và bấm nhảy.

**Lazyload & hiệu năng**
- three.js (chunk riêng 143 KB gzip) chỉ tải bằng `import()` sau sự kiện `load` + `requestIdleCallback`; chữ hero hiện bằng CSS, không chờ JS → LCP là chữ.
- Không tải 3D khi: `prefers-reduced-motion`, `Save-Data`, không có WebGL → poster SVG tĩnh (dùng token màu).
- Điện thoại: DPR ≤ 1,5, tắt antialias, 140 hạt thay vì 420, chỉ vẽ lại khi có thay đổi, 3D mờ làm nền (trừ hero/liên hệ).
- Dừng vẽ khi tab ẩn; giải phóng GPU khi rời trang hoặc bật giảm chuyển động.
- JS ban đầu: 185,2 KB gzip so với 183,8 KB bản trước (+1,4 KB). Cả hai đã vượt nhẹ mục tiêu 180 KB của NFR-01 do khung Next/React — ghi nhận cho QA, không do 3D.

**i18n**: nhãn chương, gợi ý cuộn, nhãn thanh chương có đủ VI/EN (kiểu dữ liệu bắt buộc, có test); nút đổi ngôn ngữ giữ nguyên section đang đọc và có `aria-label` nói rõ ngôn ngữ đích.

**Theme**: màu 3D đọc trực tiếp từ token CSS hiện hành, đổi theo sáng/tối không cần tải lại. Không thêm màu mới.

## 4. Chưa làm / đề xuất bước sau
- E06: thay khối hình học bằng mô hình GLB do 3D Artist dựng (Draco/Meshopt, ≤ 1,5 MB), giữ nguyên kịch bản `states.ts`.
- Lighthouse/axe/e2e trên thiết bị thật (môi trường cloud chỉ có GPU phần mềm SwiftShader nên không đo FPS thật).
- Cảnh "Liên hệ" mới là khối vàng phẳng; có thể thêm hiệu ứng vòng sáng sau khi CD duyệt concept.

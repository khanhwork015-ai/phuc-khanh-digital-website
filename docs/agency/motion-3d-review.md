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

## 3. Bản v2 (2026-12-18, sau phản hồi PO)

PO nhận xét bản v1 vẫn là "gắn thêm 3D chạy theo cuộn", chưa có ý tưởng chủ đạo nối mọi thứ. Đã quan sát trực tiếp oryzo.ai trên Chrome của PO (được PO cho phép, chỉ cuộn và xem): trang dài ~62 màn hình, **một** canvas WebGL cố định, **một** vật thể (cái lót cốc) ở giữa mọi cảnh; môi trường, ánh sáng, góc máy thay đổi quanh nó; tiêu đề lớn một bên, đoạn chữ nhỏ bên kia; dùng Rive cho minh hoạ 2D, Gaussian splat cho bàn làm việc. Không tải/sao chép mã nguồn hay tài sản.

**Ý tưởng chủ đạo PKD: "Sợi chỉ vàng".** Một trang web là nhân vật chính, luôn ở giữa khung hình. Một sợi chỉ màu vàng thương hiệu là hành trình của khách, từ "đây là ai?" tới "liên hệ ngay". Sợi chỉ được vẽ dần theo cuộn, nối chương này sang chương kia, và kết thúc ở nút liên hệ. Nút liên hệ ấy bay tới rồi hoá thành form liên hệ thật.

| Chương | Mỗi nhịp nội dung ↔ trạng thái 3D |
|---|---|
| 01 Mở đầu | Trang web tách lớp, chữ hero mờ dần khi cuộn, các lớp ghép lại; đầu sợi chỉ phát sáng bắt đầu đi |
| 02 Vấn đề (3 nhịp) | Câu 1 "hiểu ngay bạn bán gì?" → tiêu đề xáo trộn, sáng viền · Câu 2 "trên điện thoại?" → khung co cỡ điện thoại, nội dung tràn · Câu 3 "bước tiếp theo?" → nút liên hệ rơi mất; sợi chỉ thắt thành nút rối quanh trang |
| 03 Tự kiểm tra | Bản vẽ khung dây + tia quét; **lựa chọn trong widget đổi luôn trang 3D** (chưa có web → khung trống, web cũ → lệch lạc, landing → dạng một trang dọc) |
| 04 Dịch vụ (3 nhịp) | Sợi chỉ tách 3 nhánh tới 3 mô hình riêng: website doanh nghiệp, landing page, website danh mục sản phẩm; camera lướt theo, thẻ bên phải đổi theo |
| 05 Bàn giao (5 nhịp) | Bản thiết kế duyệt (khung dây) → tên miền (thanh địa chỉ sáng) → quyền quản trị (chìa khoá) → form lưu thông tin (thẻ hoá ô nhập) → tài liệu hướng dẫn |
| 06 Quy trình (5 nhịp) | 5 hạt trên sợi chỉ sáng dần; trang web được làm dần lên: phác → khung → thiết kế → kiểm tra (tia quét) → bàn giao (dạng điện thoại) |
| 07 Cam kết (3 nhịp) | Sợi chỉ khép dần thành vòng quanh trang web |
| 08 Hỏi đáp | Trang web lùi lại, mờ, nhường chỗ cho câu hỏi |
| 09 Liên hệ | Mọi khối hội tụ thành nút liên hệ; nút bay tới đúng vị trí form trên trang và form hiện ra |

**Kết nối nội dung**: mỗi chương kết bằng một câu nối dẫn sang chương sau (VI/EN, NEEDS_APPROVAL); giữa hai chương camera bay dọc sợi chỉ (nhô lên, lùi ra) chứ không cắt cảnh.

**Kỹ thuật**: chương ghim bằng `position: sticky` (không chiếm quyền cuộn); một dòng thời gian chung (`story/timeline.ts`) cho cả chữ (lớp `is-active`/`is-past`, biến `--p`) và 3D (`story/director.ts` → `story/engine.ts`), nên chữ và hình luôn cùng nhịp. three.js chỉ tải sau `load` + idle (chunk 149 KB gzip). JS ban đầu 186,2 KB gzip (bản trước 183,8 KB).

**Bản tĩnh** (giảm chuyển động / không WebGL / Save-Data / JS lỗi): không ghim, nội dung xếp dọc đầy đủ, poster SVG ở hero, không tải three.js.

**Footer**: logo, mô tả, Zalo/điện thoại/email (đã quan sát trên phuckhanh.digital, G0 report), link trang chủ, chính sách quyền riêng tư, đổi ngôn ngữ; địa chỉ và mã số thuế để "Đang cập nhật" (`data-needs-approval`), chờ PO.

**Header**: nút ngôn ngữ dạng VI | EN; đổi ngôn ngữ giữ nguyên chương đang đọc.

## 4. Bản v1 (đã thay thế)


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

(Mã v1 đã được thay bằng `features/web-design/story/*`.)

**Chuyển cảnh**: nhãn chương `01 — Mở đầu` có vạch kẻ chạy ra; tiêu đề/thẻ hiện dần theo thứ tự khi cuộn tới; đường nối các bước quy trình; nền section là dải chuyển màu mềm thay cho khối cắt; thanh chương cố định bên trái (màn ≥1280px) để biết đang ở đâu và bấm nhảy.

**Lazyload & hiệu năng**
- three.js (chunk riêng 143 KB gzip) chỉ tải bằng `import()` sau sự kiện `load` + `requestIdleCallback`; chữ hero hiện bằng CSS, không chờ JS → LCP là chữ.
- Không tải 3D khi: `prefers-reduced-motion`, `Save-Data`, không có WebGL → poster SVG tĩnh (dùng token màu).
- Điện thoại: DPR ≤ 1,5, tắt antialias, 140 hạt thay vì 420, chỉ vẽ lại khi có thay đổi, 3D mờ làm nền (trừ hero/liên hệ).
- Dừng vẽ khi tab ẩn; giải phóng GPU khi rời trang hoặc bật giảm chuyển động.
- JS ban đầu: 185,2 KB gzip so với 183,8 KB bản trước (+1,4 KB). Cả hai đã vượt nhẹ mục tiêu 180 KB của NFR-01 do khung Next/React — ghi nhận cho QA, không do 3D.

**i18n**: nhãn chương, gợi ý cuộn, nhãn thanh chương có đủ VI/EN (kiểu dữ liệu bắt buộc, có test); nút đổi ngôn ngữ giữ nguyên section đang đọc và có `aria-label` nói rõ ngôn ngữ đích.

**Theme**: màu 3D đọc trực tiếp từ token CSS hiện hành, đổi theo sáng/tối không cần tải lại. Không thêm màu mới.

## 5. Chưa làm / đề xuất bước sau
- E06: thay khối hình học bằng mô hình GLB do 3D Artist dựng (Draco/Meshopt, ≤ 1,5 MB), giữ nguyên kịch bản `states.ts`.
- Lighthouse/axe/e2e trên thiết bị thật (môi trường cloud chỉ có GPU phần mềm SwiftShader nên không đo FPS thật).
- Môi trường quanh nhân vật mới chỉ là nền tối + bụi sáng; oryzo đổi cả không gian (bàn làm việc, studio). Bước sau có thể dựng 2–3 không gian (quầy cửa hàng, màn hình điện thoại trong tay) bằng GLB.

## 6. v3 (2026-12-18): logo PKD làm nhân vật 3D, chia vùng chữ / 3D

Phản hồi PO lúc 05:52: chuyển động ổn, nhưng 3D đè lên chữ, chữ nhỏ và bị đóng khung, FAQ không có chuyển động, phần liên hệ xấu. PO cho phép dùng logo PKD làm 3D.

**Chia vùng (không còn chồng lấn)**
- Desktop: chữ nằm trong một cột bên trái (tối đa `min(38rem, 44vw)`), logo 3D ở vùng phải (tâm ở 72% bề ngang, lệch ống kính bằng `camera.setViewOffset`, không méo phối cảnh). Cỡ logo co theo vùng (44% × 62% màn hình).
- Điện thoại: logo ở ~40% phía trên, chữ ở phần dưới. Ở các chương không ghim (Tự kiểm tra, Hỏi đáp, Liên hệ) logo mờ xuống để chữ cuộn qua luôn rõ.
- Lớp nền mờ cố định sau cột chữ: sợi chỉ hoặc bụi sáng đi ngang cũng không làm rối chữ.

**Logo chuông PKD dựng bằng hình khối** (không dùng ảnh, không đổi logo gốc): thân chuông (lathe), vành, quai, vòng quỹ đạo, quả chuông, chữ P/K nghiêng, 3 ô pixel. Vàng kim loại phản chiếu môi trường studio dựng sẵn của three.js (RoomEnvironment).

**Kịch bản theo logo** (`story/director.ts`)
| Chương | Logo làm gì |
|---|---|
| Mở đầu | Logo nguyên vẹn, xoay nhẹ về chính diện |
| Vấn đề | 3 nhịp: chữ PK trôi mất → logo bị ép chật → quả chuông rơi (không còn cách liên hệ) |
| Tự kiểm tra | Khung dây + tia quét; lựa chọn đổi logo (chỉ còn thân / bị lệch / quả chuông phóng to) |
| Dịch vụ | 3 ô pixel lớn lên thành 3 khối dịch vụ (ngang, dọc, vuông), khối đang nói tới ở giữa |
| Bàn giao | Lắp dần: thân + vành → quỹ đạo → quai → quả chuông → chữ và pixel |
| Quy trình | Phác (khung dây) → khung → hoàn thiện → kiểm tra (tia quét) → bàn giao (sáng), 5 hạt trên sợi chỉ |
| Cam kết | Sợi chỉ khép thành vòng quanh logo |
| Hỏi đáp | Logo lùi lại, mờ |
| Liên hệ | Chuông rung, quả chuông phát sáng rồi bay tới và hoá thành form |

**Chữ**: H2 36–48 px, ý chính 24–30 px, thân 18–20 px, màu chữ chính 80% thay vì xám nhạt; bỏ khung thẻ ở Dịch vụ, Cam kết, kết quả Tự kiểm tra. FAQ thành accordion (nút `aria-expanded`, mở/đóng bằng `grid-template-rows`, dấu + xoay thành −, một câu mở một lúc). Form liên hệ 2 cột, ô nhập lớn hơn, số điện thoại hiện cạnh nút Zalo.

Bằng chứng: `evidence/e05-motion-3d/v3-*.png` (desktop 1440, điện thoại 390, sáng, giảm chuyển động), video ở project files `PKD_E05_3D/v3/story-scroll-v3.mp4`.

## 7. v4 (2026-12-18): thiết bị có màn hình, zoom ảnh toàn trang

PO duyệt hướng làm v4 lúc 06:28 (doc "Hướng làm v4 trang Thiết kế website", chọn phương án A).

- **Nhân vật 3D**: laptop (nắp mở theo cuộn), điện thoại, tablet dựng bằng ExtrudeGeometry, màn hình là ảnh SVG tự vẽ (`public/story/`, sinh bằng `tools/story-art/gen.py`). Nội dung ảnh là của chính Phúc Khánh Digital (PO yêu cầu 07:03): logo gốc nhúng nguyên vẹn, câu chữ lấy từ messages/vi.ts, tên miền phuckhanh.digital, số 0886 684 778. Ban đầu dùng khách giả định, đã bỏ.
- **Đổi bên**: `lens` theo chương lệch ống kính bằng `camera.setViewOffset`; chương Vấn đề đưa 3D sang trái và chữ sang phải (`data-side="right"`), nền mờ đổi chiều theo.
- **3 cú zoom toàn trang**: hero → Vấn đề (laptop → ảnh phố đêm), Dịch vụ → Bàn giao (tablet → bàn bàn giao), Quy trình → Cam kết (laptop → giấy "Chủ sở hữu: Bạn"). Lớp ảnh DOM nằm dưới canvas, bắt đầu đúng khung màn hình chiếu ra trang rồi nở kín trang; camera chỉ rời đi sau khi ảnh đã kín trang. Lớp phủ màu nền phía cột chữ giữ chữ rõ ở cả theme sáng/tối.
- **Chữ**: tiêu đề từng chữ trồi lên (`fx-rise`), câu nối sáng dần theo cuộn (`fx-scrub`), ý đang đọc trượt ngang + rõ dần (`fx-in`), nhãn chương gõ chữ (`Typed`). Tắt hết khi giảm chuyển động.
- **Form**: lưới 2 cột cao bằng nhau, nhãn ngắn, chọn nhu cầu bằng nút, chỗ báo lỗi luôn giữ sẵn.
- **Header/footer/logo**: SVG logo gốc từ phuckhanh.digital; header cố định trong suốt → mờ kính khi cuộn, 3 chế độ theme, VI|EN; footer 3 cột với kênh liên hệ của trang chính.
- **Kiểm tra**: typecheck 0, 34/34 test, build 0, ảnh chụp desktop sáng/tối, mobile 390, EN, giảm chuyển động; không lỗi console. Bằng chứng `evidence/e05-motion-3d/v4-*`.
- **Lỗi đã biết**: link Fanpage chưa có (URL có tham số, chưa đọc được); câu chữ mới vẫn NEEDS_APPROVAL; trên điện thoại ảnh nền ngang bị cắt hai bên.

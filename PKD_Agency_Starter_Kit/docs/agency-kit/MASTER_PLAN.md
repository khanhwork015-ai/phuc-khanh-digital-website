# PHÚC KHÁNH DIGITAL — AGENCY MASTER PLAN 2027

Bản đề xuất 17/12/2026.

## 01 / Tầm nhìn & quyết định đầu tư

### Mục tiêu sản phẩm

Xây dựng /thiet-ke-website thành trang dịch vụ flagship của Phúc Khánh Digital (PKD), Cà Mau: thể hiện năng lực thiết kế có chủ đích, thuyết phục khách hiểu giá trị trong vài giây, đưa họ đến bước gửi link website/fanpage hoặc gửi brief. Không biến trang thành demo công nghệ thiếu mục đích. Đây là kế hoạch đề xuất, chưa phải kết quả audit bản preview.

### North star & phạm vi

North star: số lead đủ điều kiện được xác nhận bởi tư vấn viên; phụ trợ: tỷ lệ click Zalo, tỷ lệ form được lưu thành công, tỷ lệ lead đủ điều kiện trên số phiên hợp lệ. V1 gồm landing VI/EN, 3D có fallback, form thật, đo lường, SEO, accessibility, QA, staging, release và vận hành. Không gồm CRM tự xây, thanh toán, chatbot, CMS mới hoặc hệ thống microservices nếu chưa có nhu cầu.

### Giả định phải được duyệt tại G0

Giữ route tiếng Việt, thương hiệu, logo và navigation/footer hệ thống hiện hữu; hotline Zalo 0886 684 778 và phuckhanhdigital@gmail.com phải được chủ dự án xác nhận. Chưa có repo, URL Tailscale, quyền truy cập analytics, số liệu conversion, tài sản dự án khách thật, ngân sách hosting hoặc danh sách model thực tế của tài khoản. Không đoán HEX, không bịa case study, không đưa số liệu thành tích chưa kiểm chứng.

### Tiêu chuẩn ra quyết định

P0: khách hiểu dịch vụ, form không mất lead, brand đúng, mobile nhanh, bảo mật. P1: trải nghiệm tương tác, 3D, bản EN, editorial craft. P2: thử nghiệm growth và tính năng mở rộng. Cả 3D và song ngữ là phạm vi V1 theo yêu cầu; nếu chưa đạt ngân sách hiệu năng phải tối ưu hoặc giảm chuyển động, không tự ý cắt phạm vi. Chủ dự án phê duyệt thay đổi.

### Deliverables cuối

Repo tích hợp, design specification, file .blend và asset có quyền sử dụng, API contract/migration, test evidence, performance baseline, analytics dictionary, runbook và rollback, UAT record, release notes. Mỗi artifact gắn commit SHA và ticket ID. Không dùng từ “đã đạt” khi chưa chạy kiểm thử.

## 02 / Audit bản demo & hệ thương hiệu

### Discovery không ghi đè hệ thống

BA + Tech Lead đọc README, package.json/lockfile, route map, CSS/tokens, font assets, component library, hosting config, CI, env schema (không đọc/hiện giá trị secret). Chụp desktop 1440, tablet 768, mobile 390 của homepage và preview. Lưu route hiện tại, header/footer, CTA, form, language routing, robots, network waterfall, lỗi console, build/test baseline. Bảo toàn bản demo bằng tag hoặc commit baseline; không thay toàn bộ website.

### Brand lock (không tự chọn lại palette)

Designer lấy màu từ nguồn ưu tiên: design token đang được import → CSS variables/theme config → computed styles trên homepage. Lập bảng token gốc, HEX/RGB, tên biến, usage, contrast và bằng chứng file:line/screenshot. Audit logo SVG và font license; giữ logo nguyên bản, không vẽ lại. Tạo brand-lock.md và visual reference sheet. Bất kỳ màu phụ mới nào chỉ là proposal, phải qua Creative Director và Product Owner. Màu của tài liệu kế hoạch không đại diện màu brand.

### Audit nội dung hiện có

Chuyển điểm đau thành câu hỏi cụ thể, CTA Zalo nhẹ, chứng minh đầu ra thay vì giá cố định. Giữ tính trung thực của mockup minh họa. Trang chủ hiện hữu dùng “bạn” (đọc bản public ngày 17/12/2026); đề xuất thống nhất “bạn” / “doanh nghiệp của bạn” và “chúng tôi”, không trộn “anh”. Chủ dự án duyệt tone trước khi viết EN. Không đánh đồng click CTA với lead thật.

### Kết quả G0

Inventory hiện trạng; danh sách điểm giữ/bỏ/thay; bảng brand token; risk/dependency log; audit network/SEO/a11y; baseline conversion nếu có dữ liệu. Nếu không truy cập preview, ghi BLOCKED với phần không kiểm chứng; vẫn có thể lập PRD từ brief nhưng không khóa thiết kế hoặc kiến trúc trước khi audit.

## 03 / Chiến lược marketing & CRO

### Phân khúc và job-to-be-done

A: chủ cửa hàng/SME chưa có website, cần hiện diện đáng tin và biết chi phí/phạm vi. B: doanh nghiệp có web lỗi thời, cần cải thiện nội dung/mobile/liên hệ. C: người phụ trách marketing cần landing page chiến dịch, tracking và bàn giao. Dùng 3 tình huống, không gom mọi đối tượng thành một thông điệp. Interview 3–5 người phù hợp nếu có; đây là mục tiêu nghiên cứu, không phải nghiên cứu đã thực hiện.

### Funnel & định vị

Awareness → hiểu vấn đề → hình dung giải pháp → xem đầu ra → tin tưởng → gửi link/Zalo hoặc brief → tư vấn → lead đủ điều kiện. Thông điệp đề xuất: “Website giúp khách hiểu bạn làm gì — và biết cách liên hệ.” Hỗ trợ Cà Mau và từ xa nếu thực sự cung cấp. Không cam kết top Google, tăng doanh thu hoặc thời hạn tư vấn khi chưa được xác nhận.

### CTA strategy

Primary: “Gửi link nhận góp ý qua Zalo” (đích đã xác minh). Secondary: “Xem những gì bạn nhận được” (anchor). Form là đường liên hệ dự phòng có lưu server; CTA nổi xuất hiện sau hero, không che trường nhập, không ép popup. Nếu chưa có website, nhận link fanpage hoặc mô tả nhu cầu; link là tùy chọn. Chỉ có một hành động nổi trội ở mỗi section.

### Nghiệm thu marketing

Test 5 giây: người dùng nêu được dịch vụ, đối tượng, bước tiếp theo; đề xuất ít nhất 4/5 người thật trả lời đúng. Test nhiệm vụ: gửi brief, tìm chi phí, xem phạm vi và liên hệ trong 60 giây; ghi thời gian và lỗi. AI mô phỏng chỉ giúp phát hiện vấn đề, không được xem là dữ liệu khách hàng thực. Chỉ đặt mục tiêu conversion sau khi có baseline đủ mẫu, kèm kênh và khoảng thời gian.

## 04 / Kiến trúc nội dung: trải nghiệm 01–05

### S01 / Hero — clarity trước spectacle

H1 ngắn, subhead 1–2 câu, CTA chính/phụ, chỉ báo địa phương nếu xác thực. Visual: “Website anatomy” — thiết bị desktop/mobile chứa UI minh họa tự thiết kế, các layer cấu trúc, CTA, responsive hội tụ. Ghi nhãn “Minh họa thiết kế, không phải dự án khách hàng”. H1/CTA là HTML server-render, không nằm trong canvas. Không giữ nội dung ẩn chờ animation.

### S02 / Problem — chẩn đoán

Ba tình huống: khách không hiểu doanh nghiệp; không tìm được đường liên hệ; thiếu bằng chứng tạo niềm tin. Dùng các đoạn before/after minh họa cụ thể (cùng nội dung, cách trình bày khác), có nhãn mô phỏng. Bố cục editorial thay vì ba thẻ gradient giống nhau.

### S03 / Interactive audit — trải nghiệm khác biệt

Mini demo chuyển trạng thái “Trước / Sau” cho một bố cục dịch vụ: làm nổi CTA, sắp xếp nội dung, thêm bằng chứng đúng chỗ. Điều khiển button/tabs có keyboard, aria, text mô tả; không chỉ kéo slider. Không hứa kiểm tra tự động URL thật; không fetch URL người dùng trên server trong V1. CTA sau demo dẫn tới tư vấn thật.

### S04 / Service fit — ba nhóm dịch vụ

Website doanh nghiệp: giới thiệu, dịch vụ, liên hệ. Landing dịch vụ: thông điệp, chiến dịch, conversion. Website sản phẩm/catalog: phân loại, thông tin, hỏi mua (không ngầm gồm e-commerce). Trình bày ai phù hợp, ví dụ phạm vi, thứ chưa bao gồm và CTA. Mỗi nhóm có layout biến thể nhưng cùng grid và token.

### S05 / Deliverables — đầu ra nhìn được

Bốn đầu ra chính: cấu trúc nội dung/sitemap, giao diện desktop/mobile, điểm liên hệ/lead flow, hướng dẫn sử dụng. Cho xem bản spec hoặc UI minh họa; thêm phạm vi mã nguồn/hosting/bảo trì theo thỏa thuận, không mặc định chuyển quyền chưa rõ. CTA “Gửi brief để xác định phạm vi”.

## 05 / Kiến trúc nội dung: trải nghiệm 06–10

### S06 / Process — kiểm soát rủi ro

4 bước khách nhìn thấy: (1) gửi link/brief; (2) thống nhất mục tiêu và phạm vi; (3) duyệt cấu trúc/thiết kế rồi triển khai; (4) kiểm thử, bàn giao, hướng dẫn. Trong nội bộ dùng các gate G0–G6. Công khai quyền duyệt của khách, điều kiện phát sinh và cách phản hồi; không hứa deadline vô căn cứ.

### S07 / Trust — bằng chứng thật

Giới thiệu PKD tại Cà Mau, cách làm việc, người phụ trách và liên hệ đã duyệt. Case study chỉ thêm khi có quyền sử dụng, ảnh thật, phạm vi thực hiện và dữ liệu đã đối soát. Nếu chưa có, dùng quy trình QA và artifact mẫu ghi rõ “minh họa”; không invent logo khách, testimonial, giải thưởng, số liệu tăng trưởng hoặc “agency số 1”.

### S08 / FAQ — giảm phản đối

Chi phí theo phạm vi; chưa có nội dung thì hỗ trợ đến mức nào; responsive; SEO nền tảng và không cam kết thứ hạng; timeline/hosting/bảo hành theo scope. FAQ dùng semantic disclosure, nội dung đọc được không JS, không hứa rich result. Các điều khoản cần chủ dự án duyệt.

### S09 / Contact — chuyển đổi có ghi nhận

Hai lối: chat Zalo trực tiếp và form gửi brief. Form: tên (tùy chọn), số điện thoại bắt buộc, link web/fanpage tùy chọn, loại nhu cầu và ghi chú; thông báo mục đích xử lý dữ liệu, consent theo chính sách đã duyệt. Submit state loading/success/error, giữ dữ liệu khi lỗi, không bắt mở email client. Email là kênh liên hệ riêng. Thành công chỉ khi server đã lưu lead.

### S10 / Footer & global UX

Giữ header/footer của hệ thống, breadcrumb nếu hệ thống có, link privacy, thông tin liên hệ, ngôn ngữ VI/EN. Sticky Zalo không che nội dung; anchor có offset header; back/forward và deep link hoạt động. Người dùng không có JS vẫn đọc dịch vụ, email, Zalo; nếu form cần JS phải có fallback liên hệ rõ.

## 06 / Creative direction: anti-AI-slop

### Art direction: Digital Craft / Editorial Precision

Đề xuất cảm giác studio kỹ thuật cao, tối giản có chủ đích, chất liệu hình ảnh sắc, typography mạnh, khoảng trắng thoáng, phân cấp rõ. Không copy layout agency khác. Designer tạo 2 concept có cùng brand token nhưng khác composition: A editorial + exploded UI; B modular + interactive audit. Nộp hero desktop/mobile, 2 section tiếp theo, motion storyboard và lý do phù hợp đối tượng. Chọn 1 tại G2; không ghép tùy tiện.

### Design system

Grid desktop 12 cột, tablet 8, mobile 4 (đề xuất, thích ứng grid hiện có). Max-width và spacing theo hệ hiện hữu; chỉ bổ sung token semantic: surface, text, accent, border, focus, success, error. Kiểu chữ có tiếng Việt đầy đủ, ưu tiên font thương hiệu; type scale fluid clamp, line-height thoáng. Buttons/links/inputs có default, hover, focus-visible, active, disabled, loading, error. Contrast WCAG 2.2 AA; text thường 4.5:1, chữ lớn 3:1.

### Anti-slop checklist

Không gradient tím/xanh ngẫu nhiên, orb AI, neon vô cớ, glassmorphism phủ khắp, bento card lặp, stock người vô nghĩa, icon không thống nhất, headline sáo rỗng, badge “AI-powered” không liên quan, fake dashboard số liệu. Không để hiệu ứng che chữ; không dùng lorem ipsum. Mỗi hình ảnh/animation phải có chức năng truyền đạt, một điểm nhấn thị giác mỗi viewport, lặp có chủ đích. Không tự đổi logo.

### Review thiết kế

Creative Director kiểm tra hierarchy, tính nhất quán, nhịp section, chất lượng typography, microcopy, sự nguyên bản. QC chụp ảnh ở 390/768/1440, zoom 200%, long Vietnamese/English copy, trạng thái hover/focus/error, đối chiếu token. Score ít nhất 4/5 từng tiêu chí brand, craft, clarity, responsiveness; mọi critical defect phải sửa. Đây là tiêu chí đề xuất, không phải điểm đã chấm.

## 07 / Motion architecture & interaction

### Motion system (ngân sách đề xuất)

Microinteraction 120–220 ms, reveal 350–650 ms, chuyển layout 450–750 ms, stagger 40–80 ms; dùng easing nhất quán và token. Chủ yếu transform/opacity; CSS transition cho hover/focus/accordion đơn giản, GSAP + ScrollTrigger cho 1–2 sequence kể chuyện có mục đích. Không thêm Lenis/smooth-scroll library mặc định: native scroll trước, không scroll hijack. Dùng một engine điều phối scroll; không chạy Motion + GSAP cho cùng thuộc tính.

### Storyboard theo section

Hero: tĩnh đọc được ngay; poster xuất hiện trước, canvas lazy; layer UI di chuyển nhẹ theo scroll, không khóa CTA. Problem: reveal theo dòng, before/after bằng nút. Service: đổi tab có crossfade/translate nhẹ. Deliverables: từng layer desktop/mobile lộ ra, text không bị phụ thuộc canvas. Process: progress line khi vào viewport. FAQ: mở/đóng nhanh; Contact: focus và success feedback rõ, không confetti. Giữa section dùng nhịp nền theo brand, khoảng trắng, reveal; tránh full-screen transition gây trì hoãn.

### Lifecycle và accessibility

prefers-reduced-motion: bỏ parallax, pinning, loop và chuyển động vị trí; chuyển tức thời hoặc opacity tối thiểu, dùng ảnh tĩnh 3D. Animation chỉ khởi động khi IntersectionObserver visible, pause offscreen/tab hidden, cleanup ScrollTrigger/listeners khi unmount, resize/reflow đúng. Không animation nhấp nháy, không custom cursor cản thao tác, không tự cuộn sau submit. Native scroll, keyboard, focus và anchor phải hoạt động.

### Proof of quality

Motion Designer cung cấp motion-spec.md, storyboard, recording desktop/mobile/reduced motion. QA dùng video/trace kiểm tra dropped frames, long tasks, scroll jank, layout shift, low-end device; mục tiêu ~60 fps trên thiết bị tham chiếu khi feasible, không cam kết mọi máy. Nếu 3D gây chậm: giảm DPR, geometry, texture, draw calls, bỏ postprocessing, chuyển poster. Không sửa bằng cách trì hoãn LCP content.

## 08 / Blender & 3D production pipeline

### Hero asset: Website anatomy

Một scene duy nhất minh họa website được dựng có cấu trúc: khung desktop và mobile, 2–3 layer UI, khối CTA, nhãn trên HTML ngoài canvas. Hình thức vật liệu matte/satin, ánh sáng studio nhẹ, màu từ brand lock. Không 3D chữ vô nghĩa, không hình người AI, không tạo mockup nhìn như khách thật. Tạo ảnh poster đồng nhất camera để fallback không làm layout nhảy.

### Pipeline có thể tái sản xuất

01: moodboard, thumbnail, storyboard, camera; 02: Blender model low-poly, đặt tên object, UV, PBR đơn giản, texture do team sở hữu; 03: lưu .blend, nguồn texture/license, render poster AVIF/WebP; 04: xuất glTF binary .glb, kiểm tra trục/scale, materials, animation clips; 05: tối ưu bằng glTF Transform/meshopt hoặc Draco khi lợi, KTX2/Basis nếu phù hợp; 06: validate GLB, kiểm tra WebGL trên desktop/mobile, so poster/scene; 07: handoff asset manifest, bounding box, size, camera, animation timings và lệnh build.

### Web integration

React Three Fiber + Three.js, drei chỉ import helper cần thiết; dynamic import client-only, không server render canvas. Dùng poster có aspect-ratio cố định trong initial HTML. Load canvas sau khi LCP/idle hoặc khi gần viewport; không chặn content. DPR giới hạn khoảng 1–1.5, mobile chất lượng thấp; frameloop demand nếu scene không chuyển động, pause offscreen, dispose GPU resources. WebGL failure, context lost, reduced motion, save-data hoặc máy yếu → poster. Có nút pause nếu motion kéo dài.

### Budget & acceptance

Mục tiêu GLB nén ≤ 700 KB, tổng asset 3D tải muộn ≤ 1.2 MB, poster ≤ 180 KB, texture 512–1024 px, khoảng ≤ 50k triangles và ≤ 25 draw calls làm mốc ban đầu. Đo thực tế rồi điều chỉnh; nếu không đạt, asset simplification trước khi xin exception. Agent chỉ tạo script Blender và ghi lệnh nếu Blender không được cài; không tuyên bố đã render/xuất asset. QC mở file thật, lưu screenshot + validation log + kích thước file.

## 09 / Kiến trúc công nghệ & ADR

### Quyết định chính: integrate-first, TypeScript full stack

Ưu tiên giữ framework và deployment hiện có nếu hỗ trợ route, SSR/SSG, SEO và API; không migrate toàn site vì một landing. Nếu repo cần nền React hoặc là dự án độc lập: Next.js App Router + React + TypeScript strict, Node.js LTS được framework hỗ trợ, pnpm hoặc package manager lockfile hiện tại. Server Components/SSG cho nội dung, client islands cho form, tabs, motion/3D. Pin version ổn định tương thích sau audit; không cài “latest” hàng loạt. Dùng package license được duyệt.

### Stack theo layer

UI: semantic HTML, CSS variables + CSS Modules/SCSS Modules (Sass chỉ khi repo dùng/cần); giữ Tailwind nếu sẵn có, không trộn ba hệ styling. JS chỉ cho interop/build scripts, TS cho code nghiệp vụ. Motion: CSS + GSAP/ScrollTrigger. 3D: Blender → GLB → Three.js/R3F. i18n: next-intl hoặc locale dictionary theo router hiện hữu. Validation: Zod. API: Next Route Handler hoặc BE hiện có. DB: PostgreSQL managed/hiện hữu, ORM Drizzle hoặc Prisma theo repo, migration versioned. Notification: provider transactional email đã duyệt, outbox/retry. Tests: Vitest, Testing Library, Playwright, axe, Lighthouse CI. Analytics: GA4/GTM nếu được duyệt hoặc privacy-friendly existing stack, RUM web-vitals.

### Rust: không bắt buộc vào V1

Rust/Axum đáng dùng khi có backend Rust hiện hữu, nhu cầu CPU-intensive hoặc yêu cầu vận hành riêng rõ ràng. Với một form/landing, Node/TS ít điểm lỗi, dễ duy trì và reuse; Rust/WASM không tự làm UI nhanh hơn. Nếu audit xác nhận BE Rust đang chạy, tích hợp API Rust hiện có và giữ FE TS. ADR ghi lựa chọn, phương án loại, cost/risk, migration và rollback. Không làm microservices, Kubernetes, Redis riêng nếu chưa có bottleneck.

### Hạ tầng

Tận dụng hosting hiện tại. Nếu cần mới: managed Next-compatible host + managed Postgres hoặc Docker Node sau reverse proxy TLS trên VPS có backup/monitoring. Không chọn nhà cung cấp/chi phí cuối trước G1. CI dùng GitHub Actions hoặc pipeline sẵn có. Preview riêng, staging có auth/noindex, production chỉ sau release approval. Tailscale dùng nội bộ, không thay cho production public.

## 10 / Hệ thống tích hợp & i18n

### Luồng runtime

Browser → HTTPS/CDN → route HTML/server render → client islands (audit, motion, 3D) → POST /api/leads (hoặc endpoint có sẵn) → PostgreSQL transaction (lead + outbox) → worker/email provider → nhân viên tư vấn. Analytics không chặn lead flow. Static asset phục vụ CDN có cache immutable theo hash. API response no-store; private lead data không cache public.

### Route và module ownership

Giữ /thiet-ke-website là VI canonical. Đề xuất /en/web-design là EN canonical nếu router cho phép; map locale qua route config, dùng lang, hreflang vi/en/x-default phù hợp, canonical self, sitemap chỉ production. Không redirect ép theo IP. Locale switch giữ section khi có thể, không mất form draft; dịch UI, lỗi, metadata, alt, consent. Nội dung dịch phải được reviewer đọc, không dùng auto-translate runtime.

### Cấu trúc thư mục tham khảo

app/(marketing)/thiet-ke-website/page.tsx; app/en/web-design/page.tsx; features/web-design/{sections,components,motion,scene,styles}; messages/{vi,en}; app/api/leads/route.ts; server/{leads,validation,notifications}; db/migrations; public/assets/web-design; tests/{unit,e2e,visual}; docs/agency/{prd,brand-lock,adr,design,qa,release}; .claude/agents. Mapping chính xác theo repo tại G1, không tạo cây giả nếu framework khác.

### Data boundaries

FE chỉ thấy response tối thiểu; DB credentials/provider keys server-only. Không đưa dữ liệu cá nhân vào localStorage, analytics, URL, screenshot hay log. Chỉ giữ form draft trong memory khi chuyển locale, không persist nhạy cảm. Components dùng contract ổn định; FE/BE có thể làm song song với mock fixture chỉ ở test/dev. Contract thay đổi phải BA/TL duyệt và cập nhật version.

## 11 / Lead backend: thay mailto bằng pipeline thật

### API contract đề xuất

POST /api/leads, JSON: name optional ≤ 100 chars; phone required, normalize khoảng trắng/dấu gạch, chấp nhận số Việt Nam và +84 theo validation thực tế; kiểm tra bằng libphonenumber hoặc rule đã duyệt (không chỉ 9–12 chữ số); websiteUrl optional http/https ≤ 2048; service enum business/landing/catalog/unsure; message ≤ 2000; locale vi/en; consent true; idempotencyKey UUID; attribution allowlist UTM không PII. Validate server và client. Không fetch URL này ở V1 (tránh SSRF).

### Response & trạng thái

201 {leadId, status: received}; duplicate key trả kết quả cũ phù hợp, không tạo bản ghi mới; 400 validation error, 429 rate limit, 503 transient failure. FE chỉ hiện success sau durable write, error cụ thể không lộ stack, giữ field để retry. Idempotency key giữ qua retry của cùng submit; tạo key mới khi user bắt đầu yêu cầu mới. Chống double click nhưng không dựa chỉ vào button disabled.

### Database & notification

leads(id, created_at, name, phone_normalized, website_url, service, message, locale, consent_at, consent_version, attribution, status, idempotency_key unique); outbox(id, lead_id, state, attempts, next_retry_at). Ghi lead + outbox trong transaction. Worker retry backoff, alert khi hết retry; không làm mất lead vì email lỗi. Tư vấn viên dùng dashboard/CRM hiện hữu hoặc export giới hạn quyền, không xây admin mới mặc định. Có trạng thái new/contacted/qualified/closed, định nghĩa qualified tại G1.

### Security & privacy

Rate limit theo IP/cơ chế hosting có TTL, honeypot, giới hạn body, bot challenge nếu có abuse; validate origin/CSRF nếu dùng session/cookie, CORS restrictive, parameterized queries, output escaping. Secrets từ env/secret store, TLS, least privilege, redacted logs, backup/restore. Chủ dự án duyệt privacy notice, retention/xóa dữ liệu, quy trình xử lý yêu cầu và điều khoản pháp lý hiện hành trước launch. Không gửi email thật từ staging; dùng sandbox/test mailbox.

## 12 / Performance, SEO và accessibility

### Budget release (đề xuất, đo với profile cố định)

Core Web Vitals p75: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 (field, khi đủ data); lab: median 3 lần Lighthouse mobile production build ≥ 90 performance, TBT ≤ 200 ms, LCP ≤ 2.5 s, CLS ≤ 0.1 trên profile được lưu. Không dùng điểm Lighthouse thay INP thực. Initial route JS ≤ 180 KB gzip (gồm shared chunks cần tải, loại deferred scene); CSS ≤ 50 KB gzip; initial transferred assets ≤ 800 KB; poster ≤ 180 KB. Budget xem lại sau audit, exception phải có chứng cứ và PO ký.

### Tối ưu cụ thể

SSR/SSG content, font subset có Vietnamese glyphs, preload đúng LCP asset/font cần thiết, width/height/aspect-ratio ảnh, responsive sizes AVIF/WebP; lazyload ảnh dưới fold và dynamic import 3D/animation nặng. Không lazy LCP hero. Prefetch có chọn lọc, tránh preload toàn bộ. Không dùng CSS filter/backdrop lớn trên scroll; hạn chế third-party JS, đo bundle analyzer và waterfall. Test JS disabled, slow 4G, CPU throttle và máy thật.

### SEO technical + content

H1 duy nhất, H2 có ý nghĩa, title/meta riêng VI/EN, Open Graph có ảnh đúng brand, canonical/hreflang/sitemap/robots đúng host, internal link từ homepage nếu chủ duyệt; JSON-LD Organization/Service/Breadcrumb nếu thông tin có thật, không fake reviews. Preview auth + noindex; production bỏ noindex chỉ route đã duyệt. Verify HTTP status, redirect loop, 404, broken links, metadata và Search Console sau launch. Không cam kết top Google.

### A11y

WCAG 2.2 AA làm chuẩn; keyboard toàn trang, skip link, focus-visible, tab order, labels/errors aria-describedby, live status, accordions semantic, contrast, zoom/reflow, 44 px target nội bộ khi phù hợp; screen reader smoke test. Axe không thay manual review. Reduced motion là requirement sản phẩm bổ sung. 3D trang trí aria-hidden hoặc có text alternative; không chứa nội dung duy nhất. Không khóa scroll bằng canvas.

## 13 / Tổ chức agency: quyền hạn & trách nhiệm

### Executive / Strategy

PO (người thật): duyệt brand, phạm vi, budget, privacy, launch; không giao quyền này cho AI. PM: backlog, dependency, gates, risk, báo cáo; không tự duyệt chất lượng. BA: stakeholder questions, PRD, user story, acceptance traceability. Marketing/CRO: audience, funnel, CTA, experiment; Copywriter/SEO: thông điệp VI/EN, claim ledger, metadata; không tự xác nhận thành tích.

### Creative studio

Creative Director (CD): concept, visual narrative, critique và sign-off nội bộ. UX/UI Designer: IA, wireframe, responsive, tokens, states, accessibility. Motion Designer: motion spec, timing, reduced motion. 3D Artist: .blend/GLB/poster/asset license, performance handoff. Creative Lead (CD kiêm) điều phối, không sửa chung file FE nếu không có ticket.

### Engineering

Tech Lead (TL): ADR, interfaces, dependency, threat model, review code. Team Leader (Delivery Lead): chia ticket, file ownership, merge queue, integration, unblock. FE: semantic UI, i18n, state, motion/canvas, API consumer. BE: validation, persistence, outbox, security, migrations. DevOps: CI, preview, staging, TLS, backup, observability, release/rollback. TL chịu trách nhiệm kỹ thuật; Team Leader chịu trách nhiệm tiến độ, không trùng quyền.

### Independent assurance

QA Lead: test strategy, test case traceability, báo cáo coverage và defects; QC Tester: browser/manual + automation evidence, không tự sửa branch ứng viên. Security/performance reviewer: audit secrets, abuse, CWV, dependencies. Data Analyst: event schema, dashboard, funnel, baseline/experiment; không biến CTA click thành lead. VIP Client agent: đọc brief, tự thao tác browser và phản biện như khách hàng am hiểu; chỉ UAT đề xuất, không phải người thật.

### RACI theo gate

G0/G1: BA R, PM A điều phối, PO A quyết định scope; G2: UX/CD R, PO A thiết kế; G3: TL/FE/BE/DevOps R, TL A kỹ thuật; G4: QA/QC/Sec/Data R, QA Lead A test; G5: VIP R nhận xét, PO A nghiệm thu thật; G6: DevOps R release, PO A phát hành. PM theo dõi mọi gate. Mỗi quyết định có một người chịu trách nhiệm cuối cùng cho đúng loại quyết định.

## 14 / Phân model: Claude Code Pro

### Lựa chọn thực dụng (kiểm tra /model trước)

Dùng alias `opus` cho PM/Tech Lead/BA phức tạp: planning, trade-off, conflict, release review; chọn effort high khi có. `sonnet` cho Team Leader, FE, BE, DevOps, test engineer và copywriter: triển khai ticket đã khóa, debug và review thường. `haiku` cho inventory, format, phân loại log, tạo skeleton test đơn giản nếu hiện trong picker. Không dùng model nhẹ để tự chốt security, architecture, hay UAT. Tài liệu Claude hỗ trợ `opusplan` cho plan bằng Opus, execute bằng Sonnet; nếu alias không có, đổi thủ công giữa hai model.

### Quy trình session

Mở repo từ terminal, `claude`, chạy `/model`, kiểm tra `/status` và `/usage` nếu khả dụng. Session PM ở Plan Mode hoặc read-only trong audit; yêu cầu chỉ tạo kế hoạch, chưa sửa app. Sau PO duyệt, tạo ticket branch/worktree và session mới dùng Sonnet. Subagents theo `.claude/agents/*.md`, model alias và tool allowlist; gọi đích danh agent, đưa ticket ID và artifacts. Claude Code agent teams là experimental; không cần bật mặc định. Chỉ cân nhắc khi cần 2–3 teammate thực sự tương tác và quota còn đủ.

### Bản đồ vai trò

Opus: PM, BA, TL, Security Reviewer (review khó), QA Lead (strategy). Sonnet: Delivery Lead, Copy/SEO, FE, BE, DevOps, test automation, Data Analyst (SQL/event implementation). Haiku: log triage, inventory checklist (không có thì Sonnet). Để review FE/BE độc lập, dùng Gemini ở Antigravity; không chỉ yêu cầu cùng session “tự review”.

### Giới hạn Pro và cách tiết kiệm

Claude/Claude Code chia sẻ quota; không có cam kết số agent hoặc giờ chạy. Mặc định 1 PM session, tối đa 2 worker Claude cùng lúc nếu quota cho phép. Tách context theo ticket, tránh gửi full repo/ảnh/video vào mọi lượt; lưu tóm tắt ngắn, dùng model mạnh chỉ tại gates. Tắt/không bật usage credits tự động nếu chưa duyệt chi phí. Khi gần quota, lưu checkpoint, commit an toàn, chuyển ticket độc lập sang Antigravity; không dùng cơ chế lách quota.

## 15 / Phân model: Antigravity Pro

### Model được kiểm tra trên tài liệu 17/12/2026

Google Antigravity docs liệt kê paid Pro: Gemini 4 Neon, Gemini 4 Carbon, Gemini 4 Hydrogen, Claude Sonnet 5.5 (Thinking), Claude Opus 5.5 (Thinking), Orchestrator; phụ thuộc tài khoản, bản app, trial và quota. Khuyến nghị Neon High cho Creative Director, UX concept, VIP Client và security/cross-review; Carbon High cho QA Lead, CRO review, data/SEO reasoning; Hydrogen Medium/High cho browser tasks, visual checks, motion/3D implementation nhỏ, test evidence. Có thể dùng Claude Sonnet 5.5 cho motion code nhưng reviewer cuối nên khác họ model. Nếu Neon/Carbon không có, dùng model Gemini reasoning cao nhất picker cung cấp và ghi tên thực tế.

### Cấu hình Orchestrator

Settings > Models > Orchestrator Settings (nếu bản đang dùng hỗ trợ): planner Gemini 4 Neon High; executor Gemini 4 Hydrogen Medium/High. Chọn Orchestrator cho ticket đa bước như audit giao diện, motion implementation, browser regression. Chọn model đơn Neon High cho review cần lập luận độc lập. Đây là hai model phối hợp trong một tác vụ, không phải hai approval độc lập. Không giả định multi-agent automation tự đồng bộ với Claude Code.

### Browser workflow

Mở workspace/worktree đúng ticket; browser agent truy cập preview local/Tailscale chỉ khi máy có quyền và route hợp lệ. Dùng URL do PO cung cấp, không mở Tailscale ra internet. Chụp ảnh 390/768/1440, trace network/console, video thao tác, link artifact. Browser review phải kiểm tra viewport, locale, keyboard, reduced motion, no-WebGL. Nếu browser không truy cập được, ghi BLOCKED và yêu cầu run cục bộ; không bịa screenshot. Không submit lead thật hoặc thao tác account production.

### Cross-vendor split

Claude thực hiện implementation core; Antigravity nhận snapshot commit read-only để review. Creative/Motion/3D do Antigravity triển khai trong worktree riêng, Claude TL review. Data Analyst kiểm tra event contract ở cả hai; reviewer không nhận kết luận của builder trước khi tự kiểm. Tối đa 1–2 worker Antigravity song song; kiểm quota thực tế trong Settings. Không cần chạy Swarm/Boost liên tục cho một landing page.

## 16 / Operating system: agent orchestration

### Single source of truth

Tạo docs/agency/ theo namespace riêng: 00-charter, 01-audit, PRD, brand-lock, ADR, design-spec, motion-spec, api-contract, analytics, backlog, risk-log, decision-log, qa, uat, release. Git là nguồn sự thật giữa Claude Code và Antigravity; không kỳ vọng hai app tự chia sẻ memory. Dùng issue tracker hiện có hoặc CSV/Markdown backlog trong kit. PM cập nhật state: TODO → READY → IN_PROGRESS → REVIEW → QA → UAT → DONE hoặc BLOCKED. Chỉ READY nếu dependencies và acceptance rõ.

### Worktree & merge discipline

Mỗi ticket một owner/write scope; ví dụ `git worktree add ../pkd-fe -b feat/pkd-fe <approved-base>` (thay base thật). Motion/3D chỉ sửa scene/motion/assets; BE chỉ sửa server/db/API; FE chỉ sections/styles/i18n đã phân. Nếu hai ticket chạm shared file, TL chỉ định 1 owner hoặc serialize. Không force push, reset --hard, delete DB, chạy migrations production hoặc publish nếu chưa PO duyệt. PR nhỏ; TL review, CI xanh, merge queue, cập nhật base sau từng gate.

### Handoff contract (mỗi task)

Ticket ID, base/head SHA, role, model thực chạy, mục tiêu, constraints, acceptance, files owned/changed, commands ran + exit code, screenshot/test links, known issues, blockers, next owner, trạng thái. Không có bằng chứng = NOT_RUN. PM không mark DONE chỉ vì agent trả “complete”. Kit kèm mẫu handoff và review JSON; cùng candidate commit cho tất cả approval. Cập nhật lockfile có chủ đích, không để agent tự nâng dependencies ngoài scope.

### Permission & security

Mặc định request review/plan trước hành động có side effects; không bypass sandbox/permissions. Không cấp secret cho agent nếu không cần; `.env.example` chỉ tên biến, không giá trị. Review scripts lạ trước khi chạy, không paste token/Zalo credential; staging test data giả lập. PO duyệt riêng install, chi phí phát sinh, thay hạ tầng, production DNS/deploy. Ghi lại quyết định ngoài brief trong ADR.

## 17 / Roadmap: 20 ngày làm việc dự kiến

### Wave 0 / Ngày 1–2 — G0 Discovery

PM tạo charter; BA audit brief và 3 nhóm khách; TL inventory repo; CD khóa brand; Data Analyst kiểm baseline. Chạy song song 2–3 nhánh read-only. Output: audit, risk, baseline, brand-lock, phạm vi. Gate G0: PO xác nhận mục tiêu, nguồn brand, quyền truy cập và những điểm chưa biết. Không bắt đầu redesign nếu màu/route còn mơ hồ.

### Wave 1 / Ngày 3–4 — G1 Blueprint

BA viết PRD/user stories, CRO chốt funnel/CTA, TL viết ADR/API/data flow, Data Analyst lập event schema, DevOps chọn staging topology. PO duyệt scope, privacy, support terms, cost assumptions; TL duyệt contract. Gate G1: requirements có ID/acceptance, mô tả lead flow, stack, test plan, dependency list. Không tạo DB thật trước khi được duyệt.

### Wave 2 / Ngày 5–8 — G2 Creative

Copy/SEO viết VI/EN; CD + UX dựng 2 concept, mobile/desktop, component states; motion/3D làm prototype nhỏ và test budget; QC/VIP phản biện concept. Gate G2: PO chọn 1 concept, duyệt copy, brand token, storyboard, mockup disclaimer, 3D poster và fallback. Nếu bị từ chối, sửa concept trước code production. FE có thể scaffold riêng sau G1 nhưng không lock visual.

### Wave 3 / Ngày 9–14 — G3 Build

Delivery Lead chia worktrees. FE build sections/i18n; BE build API + DB/outbox; motion/3D tạo asset và integration; DevOps staging/CI; Data Analyst instrumentation. TL merge theo contract: scaffold → static → API → form → interactive → 3D → analytics → integration. Unit/e2e tests ngay từng ticket. Gate G3: feature complete trên staging, smoke xanh, không phá homepage, tất cả artifact có SHA.

### Wave 4 / Ngày 15–17 — G4–G5 Quality & UAT

QA/QC, security/perf, Data Analyst review candidate; VIP thực hiện UAT sau G4, PO thật duyệt sau khi sửa lỗi. 4 review độc lập cùng SHA. Nếu sửa code sau review, tạo candidate mới và chạy lại checks/approval. Gate G5: UAT pass, không P0/P1, PO ký.

### Wave 5 / Ngày 18–20 — G6 Launch & observe

DevOps backup, verify rollback, preflight DNS/TLS/env, PO duyệt release, smoke production và theo dõi. 24–72 giờ đầu rà lead pipeline, error, 404, metrics. Tuần 2–4 đo baseline và đề xuất 1 experiment. 20 ngày là lịch ước tính theo scope/quota/feedback, không cam kết thời gian hoặc chi phí; PM replan tại gate.

## 18 / QA/QC: test matrix và severity

### Functional / integration

T01: route VI/EN trả 200, locale switch, anchor/deep link, back/forward. T02: Zalo primary/floating và email mở đúng đích (test không gửi thật). T03: form valid → 201 → DB row → outbox → sandbox email; verify lead ID. T04: thiếu phone, phone sai, URL sai, consent false, injection/oversize → không lưu. T05: duplicate click/retry cùng key → một row. T06: 429/503/offline → thông báo đúng, không mất nội dung, retry. T07: provider lỗi → lead vẫn lưu, retry/alert hoạt động. T08: analytics event đúng một lần, không PII. T09: homepage/route khác không regression.

### Visual/browser/device

T10: 360/390/768/1024/1440/1920, long text VI/EN, zoom 200%, landscape; không horizontal overflow. T11: Chromium/Firefox/WebKit desktop, Android Chrome/iOS Safari thiết bị thật nếu có (emulator không thay thiết bị thật). T12: keyboard, screen reader, focus/error, contrast, axe WCAG. T13: reduced motion/no WebGL/slow network/JS disabled, poster & CTA vẫn có. T14: motion replay, scroll/resizing, back navigation, memory leak/cleanup. T15: visual regression so với approved screenshots; thay đổi intentional có sign-off.

### Security / performance / SEO

T16: CSRF/origin/CORS tùy auth, spam/rate limit, SQL/XSS payload test cục bộ, no exposed secrets/PII, dependency scan. T17: Lighthouse 3 lần, network/bundle budgets, Web Vitals RUM, long tasks. T18: robots/canonical/hreflang/OG/structured data/sitemap; staging noindex/auth. T19: migration/backup restore và rollback rehearsal staging. T20: server monitoring, alert/email failure, retention/delete flow. Mỗi test có expected, actual, device/version, SHA, evidence, PASS/FAIL/BLOCKED/NOT_RUN.

### Severity & exit

P0: mất dữ liệu, lộ PII, không truy cập, sai brand/route nghiêm trọng, release không thể rollback → stop. P1: form/CTA chính lỗi, mobile unusable, critical accessibility, security high, budget vượt nghiêm trọng → block. P2: lỗi phụ có workaround → PO có thể accept ghi rõ. P3: cosmetic. Gate G4: 0 P0/P1, toàn test critical PASS, mọi P2 có owner/due date và acceptance. Không tính NOT_RUN là PASS. Regression suite bắt buộc sau mọi fix.

## 19 / VIP Client: UAT thực sự khó tính

### Persona giả lập (không phải testimonial)

Khách VIP là chủ doanh nghiệp kiêm giám đốc marketing, từng mua website và quản lý agency, hiểu UX, SEO, conversion, brand, mobile, dữ liệu và bảo mật; coi trọng ROI, sự rõ ràng và quyền sở hữu. Có chính kiến: không chấp nhận animation vô ích, fake case, form mailto, nút Zalo khó tìm, chi phí mơ hồ, khó duy trì. Không ép khen hoặc “đóng vai khách dễ tính”. AI reviewer không được giả vờ là khách thật hay tự ký hợp đồng.

### Nhiệm vụ tự trải nghiệm

Không đọc lời tự đánh giá của dev trước. Mở candidate preview, dùng mobile trước, desktop sau. Sau 5 giây tự trả lời trang bán gì/cho ai/bước tiếp theo; tìm 3 phạm vi, đầu ra, chi phí, quyền duyệt; thử audit demo, chuyển EN, keyboard, tắt motion/WebGL, gửi form synthetic, kiểm tra success evidence do QA cung cấp, mở Zalo không gửi tin. Ghi video/screenshot/URL/viewport; phân biệt quan sát trực tiếp với nhận định và thứ chưa test.

### Scorecard 100 điểm

Clarity & relevance 20; brand/editorial craft 15; trust & claim integrity 15; conversion/lead journey 20; mobile/accessibility 10; motion/3D có ích 10; technical transparency & ownership 10. Mỗi mục có điểm tối đa, evidence và lỗi. Đề xuất PASS khi ≥ 85/100, không mục nào dưới 60% điểm tối đa, không critical defect và nhiệm vụ chính pass. Nếu không đủ bằng chứng → BLOCKED, không tự bù điểm. Nêu 3 điều thuyết phục, 3 objection cụ thể, 3 yêu cầu sửa ưu tiên, quyết định APPROVE/CHANGES_REQUESTED/BLOCKED.

### UAT người thật

PO mời 1–3 khách/đồng nghiệp có profile phù hợp (nếu có), dùng cùng scenario và ghi phản hồi thật. PO duyệt cuối cùng, có thể bác nhận xét AI có lý do, nhưng không bỏ qua P0/P1 hoặc rủi ro bảo mật. Tách synthetic VIP review khỏi bằng chứng user research. Không đăng lời khen giả lên website. G5 record: candidate SHA, điểm, test evidence, changes, exceptions, tên người duyệt thật, timestamp.

## 20 / 4 lớp phê duyệt độc lập & release

### Quality Board cho cùng candidate

1. Creative/UX QC (Antigravity Neon): brand lock, design fidelity, mobile, anti-slop, motion. 2. Technical/Security reviewer (khác session và ưu tiên khác họ model với builder): API, data, dependencies, security, rollback. 3. QA/QC reviewer (Antigravity Carbon/Claude độc lập): test suite + browser evidence, performance/SEO/a11y. 4. VIP Client (Neon High session mới): UAT và scorecard. Nếu một người/agent build, không dùng chính session đó làm approval tương ứng; 4 vai trò không đồng nghĩa 4 người thật. Data Analyst sign-off instrumentation bổ sung.

### Review record

Mỗi reviewer nhận brief + approved spec + SHA + preview, không nhận kết luận các reviewer khác trước khi tự kiểm. Record JSON: candidate_sha, artifact_manifest_hash (nếu tạo), reviewer_role, model_actual, decision, checks[{id,result,evidence}], blockers, exceptions, timestamp. PM so cùng SHA/manifest, kiểm độc lập và tổng hợp. Nếu có BLOCKED/CHANGES_REQUESTED, mở ticket fix, không vote đa số bỏ qua. Code thay đổi → candidate mới, re-run gates; PO quyết định cuối cùng.

### DevOps release flow

CI: install frozen lockfile → lint/typecheck → unit → build → e2e → axe → Lighthouse budget → secret/dependency scan → immutable artifact. Preview per PR nếu có; staging production-like, auth/noindex, DB test riêng. Preflight production: backup DB và restore rehearsal, env/secrets, migration additive/backward-compatible, DNS/TLS, analytics consent, contact links, noindex removal, PO approval. Deploy artifact đã test; verify health, route, lead synthetic có gắn cờ và xóa theo quy trình.

### Rollback & hypercare

Lưu previous release, rollback command theo hosting, migration compatibility (không tự reverse phá dữ liệu). Trigger rollback: lead insert failure, P0/P1, error rate tăng bất thường so baseline, health fail. Alert owner, rollback app, giữ lead data, điều tra và incident report. Smoke sau rollback. 24–72h theo dõi lead/outbox, error, latency, 404, resource; owner thật nhận alert. Không auto-deploy production bằng agent chỉ vì CI xanh.

## 21 / Data Analytics & growth loop

### Event contract (không gửi PII)

page_view (route, locale, source_group); hero_cta_click / floating_zalo_click (placement, locale); deliverables_view (section_id); audit_demo_interaction (state); service_select (type); form_start (form_id); form_validation_error (field_name, error_code, không value); form_submit_attempt; lead_created (server confirmed, opaque event id dùng dedupe nếu phù hợp privacy); form_submit_failed (error_code); locale_switch; web_vital (metric, value, device_bucket). Click Zalo ≠ tin nhắn được gửi ≠ lead qualified. Không gửi phone, name, URL khách nhập, email, message, free-text hay raw query.

### KPI & dashboard

Sessions hợp lệ (loại bot/test theo rule), CTA CTR = sessions có click / sessions hợp lệ; form completion = successful submits / sessions started form; conversion = deduped confirmed leads / sessions (nếu attribution hợp lệ); qualified lead rate = qualified leads / confirmed leads; lead response time = contacted_at – created_at (median/p90 nếu có). Theo kênh, thiết bị, locale và campaign; denominator nhất quán, số mẫu và ngày rõ. Zalo lead đối soát thủ công nếu không có integration hợp lệ. Không báo 0 như thật khi tracking chưa chạy.

### Kiểm thử instrumentation

Data Analyst lập event dictionary, expected trigger, params, consent, dedupe, owner; dùng DebugView/network log/test endpoint staging, verify 1 hành động → 1 event, không PII. Server lead count đối soát DB; không chặn submit vì analytics offline. Consent và retention theo policy đã duyệt; QA test opt-out. Report weekly sau launch nếu PO chọn cadence; không gửi tự động khi chưa cấu hình.

### Experiment plan

Sau 2–4 tuần hoặc đủ mẫu, chọn một hypothesis (ví dụ CTA “Gửi link” dễ hiểu hơn “Nhận tư vấn”), định nghĩa metric, baseline, MDE, sample size và stopping rule trước test. Nếu traffic thấp, ưu tiên interview/usability test thay A/B thiếu mẫu. Không thay nhiều biến cùng lúc; không hứa tăng conversion. PM duyệt experiment, Data Analyst báo kết quả + uncertainty, PO quyết định rollout.

## 22 / Bộ prompt: lệnh điều phối và discovery

### P00 — Master PM / Claude Opus, plan mode

Bạn là PM của PKD, điều phối dự án /thiet-ke-website. Đọc brief, tài liệu agency, repo read-only. Không viết production code. Lập audit charter, danh sách giả định/blockers, stakeholder decisions, RACI, backlog ticket ID/dependencies/owner/model/write scope/acceptance/gate. Chia 2–3 luồng read-only trước; không gọi tất cả agents cùng lúc. Giữ route và brand; không bịa màu, claim, metrics. Trình G0 checklist, quyết định cần PO duyệt. Chỉ chuyển G1 khi PO phê duyệt rõ ràng. Mọi agent phải nộp handoff có SHA và evidence. Dừng nếu cần secret, chi phí, quyền production.

### P01 — BA / Claude Opus

Đọc audit và demo brief. Viết PRD có persona/JTBD, funnel, in/out scope, functional/nonfunctional requirements ID, VI/EN route, form success/error/consent, user stories Given/When/Then, acceptance traceability với test IDs. Nêu câu hỏi PO, assumptions và conflicts; không tự chốt support/pricing/timeline. Nộp PRD + acceptance matrix, không sửa code.

### P02 — Brand audit / Antigravity Neon High

Mở homepage hiện hữu và preview do PO cấp; inventory token CSS, logo/font, component, computed style. Chụp desktop/mobile, ghi HEX/variable/source line và contrast. Chỉ đề xuất kế thừa, không redesign. Tách màu thật và màu đề xuất. Nếu preview inaccessible, ghi BLOCKED. Nộp brand-lock.md và screenshots; không đoán palette.

### P03 — CRO & Copy / Neon High + Claude Sonnet

Đọc PRD, brand lock, evidence ledger. Đề xuất flow 10 sections, message hierarchy, CTA chính/phụ, 3 service groups, objection FAQ, trust proof. Viết VI “bạn/chúng tôi” và EN tự nhiên, không bịa case, ROI, thời hạn, top Google. Gắn claim ID + source hoặc NEEDS_APPROVAL. Nộp content matrix, metadata, copy mobile lengths và 5-second test script. Không sửa code.

## 23 / Bộ prompt: creative, motion, 3D

### P04 — Creative Director / Antigravity Neon High

Đọc approved PRD, brand-lock, content matrix. Tạo hai hướng art direction editorial khác composition, không gradient/bento/slop. Thiết kế hero + 2 section trên 1440/390, states, grid/type/spacing tokens, mockup disclaimer. Trình rationale, contrast, assets/license, motion storyboard, critique tự nêu điểm yếu. Không tự đổi màu/logo. Chờ PO chọn concept; nộp spec rõ kích thước và responsive, không chỉ ảnh đẹp.

### P05 — UX/UI / Antigravity Neon/Carbon High

Triển khai concept đã duyệt thành design spec 10 sections, desktop/mobile/tablet, states, keyboard, error/loading/success, locale và reduced motion. Mô tả component hierarchy, token mapping, layout behavior, accessibility. Dùng preview/browser prototype chỉ trong scope được giao, screenshot so với spec. Không xây lại header/footer. Báo gaps cần CD/PO quyết định.

### P06 — Motion / Antigravity Orchestrator (Neon/Hydrogen)

Đọc motion-spec và brand lock. Tạo sequence CSS/GSAP theo storyboard, không scroll hijack, không ẩn LCP; dùng transform/opacity, reduced-motion, viewport gating, cleanup. Chỉ sửa files motion được cấp. Test scroll, resize, route back, keyboard và low-end fallback. Nộp timing table, recording, performance trace, commands/exit codes; giảm hiệu ứng nếu vượt budget.

### P07 — 3D Artist / Antigravity Neon High + Hydrogen

Tạo scene Website anatomy bằng Blender theo camera/color đã duyệt; low-poly, PBR, 2–3 layers, không fake case. Lưu .blend, texture provenance, poster AVIF/WebP, GLB tối ưu và manifest. Nếu Blender chưa có, cung cấp script bpy tái lập, ghi NOT_RUN chứ không nhận đã render. Đo GLB/triangles/draw calls, validate file, chụp scene và poster; bàn giao R3F camera/animation/fallback. Không sửa FE ngoài scope. Yêu cầu PO duyệt asset trước tích hợp.

## 24 / Bộ prompt: engineering & data

### P08 — Tech Lead / Claude Opus

Audit stack và ADR. Chọn integrate-first; nếu Next/React phù hợp, chốt TS, API, DB, i18n, motion/3D lazy, budgets, folder ownership, migration/rollback, threat model. So sánh Rust vs Node theo nhu cầu thật; không migrate site vô cớ. Viết API contract và fixture, dependency pinning, test plan, ADR với trade-off. Chờ G1. Review PR khác session bằng evidence, không tự duyệt commit mình viết.

### P09 — FE / Claude Sonnet

Nhận ticket và approved spec. Chỉ sửa FE scope, build semantic server-rendered sections, CSS tokens hiện hữu, mobile-first, VI/EN, CTA, accessible form states với API contract. Dynamic import 3D và motion, poster fallback, keyboard/reduced motion. Không hardcode brand, fake projects hoặc mailto submit. Test unit/Playwright/visual; chạy lint/typecheck/build theo repo. Nộp diff, SHA, screenshot 390/1440, known issues, commands thực chạy. Không merge/deploy.

### P10 — BE / Claude Sonnet

Theo API contract: validate server, normalize phone, consent, idempotency, rate limit, durable lead+outbox transaction, retry, redacted logs, response codes. Không fetch URL khách, không ghi PII vào analytics, không gửi production email. Tạo additive migration và rollback notes, test valid/invalid/duplicate/concurrency/provider failure, test DB riêng. Nộp API sample synthetic, migration, evidence, blockers; không chạy production migration.

### P11 — DevOps / Claude Sonnet (TL review Opus)

Audit hosting/CI. Tạo pipeline frozen install/lint/typecheck/test/build/e2e/a11y/perf/scan, staging auth/noindex và test secrets. Viết release/rollback runbook, backup restore rehearsal, alert ownership. Không đổi DNS, public Tailscale hoặc deploy production khi chưa PO duyệt. Nộp CI logs và rehearsal evidence, env schema không giá trị.

### P12 — Data Analyst / Gemini Carbon High + Sonnet

Định nghĩa event schema, triggers/params/consent/dedupe, KPI denominators, QA test và dashboard spec. Triển khai đúng scope tracking, test staging DebugView/network + DB synthetic; không PII. Đừng coi click Zalo là lead. Nêu baseline unknown và sample size trước experiment. Nộp dictionary, evidence, gaps và tracking sign-off.

## 25 / Bộ prompt: độc lập, VIP và release

### P13 — QA Lead / Antigravity Carbon High

Từ PRD/API/design spec, tạo traceability + test matrix T01–T20, chạy hoặc điều phối trên candidate SHA đã khóa. Dùng browser 390/768/1440, network/console, Playwright, axe, Lighthouse; test lỗi form, idempotency, fallback, locale. Không sửa candidate branch. Mỗi test ghi actual/evidence/PASS/FAIL/BLOCKED/NOT_RUN; severity + repro. Không suy kết quả từ lời dev. Nộp decision và blockers.

### P14 — Independent reviewers / Neon High hoặc Claude Opus

Nhận SHA/spec/preview, không nhận kết luận builder. Theo role: creative review brand/layout/anti-slop; technical/security review API/PII/abuse/rollback; QC review test coverage/browser/perf. Tự kiểm chứng artifact, commands có phép. Không write code. Nộp review JSON, kết quả từng check, evidence path, P0–P3 defects; không approve nếu critical evidence thiếu. Ghi model thực chạy và mọi hạn chế.

### P15 — VIP Client / Antigravity Neon High, session mới

Bạn là khách VIP giả lập: chủ doanh nghiệp kiêm marketing director, hiểu website, CRO, SEO, motion, ownership và bảo mật. Đừng nịnh agency. Đọc brief và tự thao tác candidate mobile rồi desktop; không đọc nhận xét dev. Thực hiện scenario UAT và scorecard chương 19. Hỏi “vì sao tôi nên trả tiền?”, “tôi nhận gì?”, “lead có được lưu thật không?”, “animation có giúp tôi hiểu không?”. Chỉ công nhận điều quan sát/kiểm chứng; chấm 7 mục/100, 3 strengths, 3 objections, 3 fixes, quyết định. Không giả làm người thật hay ký phê duyệt thay PO. Không submit dữ liệu thật.

### P16 — Release PM / Claude Opus

Đối chiếu 4 review records cùng SHA, QA evidence, Data sign-off, P0/P1=0, UAT và PO human approval. Nếu thiếu, BLOCKED và mở ticket. Nếu đầy đủ, trình checklist G6, artifact SHA, deployment/rollback runbook, risk/exception; yêu cầu PO duyệt release riêng. Không tự deploy. Sau PO approval, giao DevOps chạy đúng runbook, báo smoke/monitoring, không tự tuyên bố success nếu chưa có evidence.

## 26 / Backlog & cách dùng bộ kit

### Ticket map theo nhóm

D01 charter / D02 audit repo / D03 brand / D04 audience; S01 PRD / S02 CRO-copy / S03 ADR-API / S04 analytics; C01 concept / C02 design spec / C03 motion prototype / C04 Blender prototype; E01 scaffold / E02 static sections / E03 i18n / E04 backend lead / E05 form integration / E06 production 3D / E07 motion / E08 analytics / E09 staging CI / E10 merge; Q01 functional / Q02 visual-a11y / Q03 security-perf-SEO / Q04 data / Q05 fix regression / U01 VIP / U02 PO; R01 rehearsal / R02 launch / R03 hypercare. CSV kèm theo có dependency, owner, model, output, acceptance và gate cho từng ticket.

### Bắt đầu trong repo của anh

1. Tải kit ZIP, giải nén vào thư mục riêng, đọc README. Copy `.claude/agents` vào repo sau khi so trùng tên; merge CLAUDE.md/AGENCY_RULES.md thay vì overwrite. Copy docs/agency-kit để PM đọc; không ghi đè tài liệu hiện có. 2. Tạo baseline commit/tag do PO duyệt, branch planning, khởi chạy Claude Code ở repo. 3. Chọn Opus, paste P00, yêu cầu audit read-only; chưa cấp production. 4. Mở Antigravity cùng snapshot repo (read-only hoặc worktree riêng), Neon High, paste P02. 5. PM tổng hợp G0; PO duyệt rồi mới P01/P03/P08. 6. Theo backlog và gate, từng ticket dùng prompt đúng role, nộp handoff, review độc lập.

### Cách điều phối hàng ngày

PM đọc backlog, pick tối đa 2–3 READY độc lập; gắn owner/model/base SHA, giao file scope. Mỗi worker báo blocker sớm; khi xong nộp handoff + PR. TL merge tuần tự; PM cập nhật dependencies và gate. Nếu agent vượt scope, dừng, review diff và revert có kiểm soát bằng PR, không reset phá dữ liệu. Khi quota hết, checkpoint, chuyển việc độc lập sang nền tảng kia. Không lặp full context: chỉ brief + artifacts cần thiết.

### Tài liệu nguồn và giới hạn

Nguồn kiểm tra ngày 17/12/2026: code.claude.com/docs/en/model-config ; code.claude.com/docs/en/sub-agents ; code.claude.com/docs/en/agent-teams ; support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan ; antigravity.google/docs/models/ ; antigravity.google/docs/browser/ ; antigravity.google/docs/settings/ ; nextjs.org/docs/app/guides/lazy-loading ; nextjs.org/docs/app/guides/internationalization ; web.dev/articles/vitals ; w3.org/TR/WCAG22/ ; phuckhanh.digital/ . Model picker thực tế là nguồn cuối cho quyền tài khoản. Tài liệu này chưa truy cập repo/preview, chưa chạy build/test, chưa xác minh màu/hosting. Mọi budget/timeline/stack cụ thể là đề xuất cần gate approval.

## 27 / Bộ prompt bổ sung: quản lý & kiểm thử

### P17 — Team Leader / Claude Sonnet

Nhận backlog đã duyệt từ PM, ADR từ TL, candidate base SHA. Phân rã mỗi ticket thành việc 0.5–2 ngày, xác định owner, branch, file write scope, API contract, dependency và acceptance. Đề xuất merge order, tránh hai agent sửa shared file/lockfile. Kiểm tra handoff và CI; yêu cầu sửa khi thiếu evidence, không tự duyệt technical quality. Báo PM trạng thái READY/BLOCKED và risk mỗi ngày. Không merge hoặc deploy khi chưa đủ quyền. Nộp delivery-board và integration report.

### P18 — QC Tester / Antigravity Hydrogen + Carbon High review

Nhận candidate SHA, preview URL và test cases QA Lead. Chạy browser độc lập: mobile trước, tablet, desktop; ghi device/browser/version, screenshots, video, console/network và step-by-step repro. So approved design với thực tế; thử keyboard, long VI/EN, offline, form invalid/duplicate, reduced motion, no-WebGL. Không dùng dữ liệu thật. Tạo bug ID, severity, expected/actual, evidence. Không sửa code; không PASS nếu chưa chạy. Chuyển QA Lead tổng hợp.

### P19 — Security & Performance / Antigravity Neon High hoặc Claude Opus độc lập

Đọc API, threat model, deployment config và candidate. Review server validation, secrets, PII, idempotency, rate limit, injection, auth/CORS/CSRF theo ngữ cảnh, backup/rollback, supply chain. Chỉ test staging có phép, không scan production. Chạy Lighthouse/bundle/trace theo profile cố định; kiểm LCP, CLS, TBT, field INP nếu có. Đưa evidence cho từng budget, nêu impact và fix ưu tiên. Không chấp nhận fake PASS hoặc tự cấp exception; nộp technical review JSON cùng SHA.

### P20 — SEO & localization reviewer / Gemini Carbon High

Review content VI/EN đã duyệt, heading, title/description, internal links, accessibility, canonical/hreflang, sitemap/robots, OG, schema có dữ liệu thật và HTTP status. Kiểm tra từ khóa theo intent địa phương mà không nhồi từ khóa, không dịch từng chữ, không hứa thứ hạng. Test preview noindex và production preflight; chỉ quan sát host có quyền. Nộp SEO checklist, screenshot hoặc HTML evidence, issue ID và copy fix đề xuất. Không thay route hoặc publish.


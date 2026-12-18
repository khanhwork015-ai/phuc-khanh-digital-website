# Báo cáo G0 — Discovery & Audit · /thiet-ke-website

- Bản: v2 (cập nhật sau khi PO gửi repo + thư mục local) · Base SHA audit: `f73b341768d64b47a9ea499a683086c8e56dae07` (main)
- Ngày: 2026-12-17 · Vai trò: Executive PM (P00) · Model thực chạy: Claude Opus 5.5 · Chế độ: chỉ-đọc / plan
- Trạng thái gate: **G0 = BLOCKED** (chờ nguồn repo/preview + PO duyệt). Báo cáo này KHÔNG tự phê duyệt.
- Không viết code, không đổi thiết kế, không deploy, không gửi form/email, không POST tới API.

## 1. Nguồn đã đọc và nguồn còn thiếu

| Nguồn | Trạng thái | Bằng chứng |
|---|---|---|
| AGENCY_RULES.md, CLAUDE.md, README.md | ĐÃ ĐỌC | `/mnt/project-files/PKD_Agency_Starter_Kit/` |
| MASTER_PLAN.md (27 chương), BACKLOG.csv (32 ticket), GATES.md, HANDOFF.md, REVIEW_TEMPLATE.json | ĐÃ ĐỌC | `docs/agency-kit/` |
| Prompts P00–P20 (21 file) | ĐÃ ĐỌC | `docs/agency-kit/prompts/` |
| `.claude/agents/*.md` (21 agent) | ĐÃ ĐỌC (v2) | Có trong repo tại `PKD_Agency_Starter_Kit/.claude/agents/`; bản tải lên project thiếu thư mục này |
| Repo `khanhwork015-ai/phuc-khanh-digital-website` | ĐÃ ĐỌC (v2) | 1 commit `f73b341` "chore: initial commit with PKD Agency Starter Kit and Master Plan 2027"; 52 file, **chỉ có kit + Master Plan (.md/.pdf), không có mã nguồn website** |
| Thư mục local `D:\PhucKhanhStudio\Project\Landing Page - Phúc Khánh Digital Website` | ĐÃ ĐỌC chỉ-đọc (v2) | Cùng 52 file, HEAD `f73b341`; khác biệt duy nhất: `BACKLOG.csv` đổi line-ending (git diff bỏ qua CR/space = rỗng) |
| **Mã nguồn đang chạy ở phuckhanh.digital** | **BLOCKED – không có trong repo/thư mục được cấp** | Chưa rõ nằm ở đâu |
| Preview/Tailscale của /thiet-ke-website | **BỎ** theo PO (v2): "bỏ qua url demo đi làm 1 cái mới" | Tin nhắn PO 2026-12-17 |
| Analytics / số liệu conversion | **BLOCKED – chưa cấp quyền** | MASTER_PLAN §01 |
| Site public https://phuckhanh.digital/ | QUAN SÁT CHỈ-ĐỌC (GET) | Trình duyệt tích hợp, 2026-12-17 ~16:35 UTC; chi tiết mục 2 |

> Lưu ý phương pháp: số liệu ở mục 2–3 lấy từ **bản build production đang chạy** (computed style + CSS đã biên dịch), là nguồn ưu tiên thấp nhất theo MASTER_PLAN §02. Chưa đối chiếu được với source token. Do PM quan sát, cần Tech Lead (D02) và Brand Auditor (D03) kiểm chứng độc lập trước khi dùng làm brand-lock.

## 2. Hiện trạng kiến trúc & công nghệ (quan sát từ production)

| Hạng mục | Quan sát | Bằng chứng | Độ tin cậy |
|---|---|---|---|
| Framework | Next.js **App Router** | script `/_next/static/chunks/app/layout-*.js`, `main-app-*.js`, `window.__next_f` có; không có `__NEXT_DATA__` | Cao |
| Phiên bản Next/React | NOT_RUN | Cần package.json/lockfile | — |
| Styling | **Tailwind CSS v4.3.5** + theme token tuỳ biến | chuỗi `tailwindcss v4.3.5` trong `/_next/static/css/998b903082f90d10.css` | Cao |
| Theme | Dark mặc định, có `[data-theme=light]` | `<html data-theme="dark">`, rule `[data-theme=light]{…}` | Cao |
| Smooth scroll | Lenis | class `lenis` trên `<html>` | Trung bình |
| Web server | `server: LiteSpeed` | response header `/` | Cao (không rõ đây là origin hay proxy) |
| Header bảo mật | Không thấy HSTS, CSP, X-Frame-Options | header `/` trả null | Trung bình (cần kiểm tra server-side) |
| Lead API | `/api/leads` tồn tại: GET → 405, OPTIONS → 405 | fetch chỉ-đọc, không gửi POST | Trung bình (chỉ biết route có, chưa biết logic/DB) |
| Form hiện có | 1 form: `website` (có thể honeypot), `fullName`, `phone`, `fanpageUrl`, `plan`; không có `action` → xử lý bằng JS | DOM homepage | Cao về field, thấp về luồng xử lý |
| Route `/thiet-ke-website` | **404** trên production | fetch `/thiet-ke-website` → 404 | Cao |
| Route `/en/web-design` | 404 | fetch → 404 | Cao |
| Route `/profile` | redirect | fetch → opaqueredirect | Cao |
| SEO | `lang="vi"`, canonical `https://phuckhanh.digital/`, robots `index, follow`, OG/Twitter đầy đủ, robots.txt chặn `/api/`, sitemap chỉ có 1 URL (trang chủ) | meta + `/robots.txt` + `/sitemap.xml` | Cao |
| Kênh liên hệ trên site | Zalo `zalo.me/0886684778`, `tel:0886684778`, `mailto:phuckhanhdigital@gmail.com`, Facebook page, Messenger | `a[href]` homepage | Cao (vẫn cần PO xác nhận đúng kênh chính thức — MASTER_PLAN §01) |
| Định vị trang chủ | Dịch vụ **quản lý Fanpage Facebook** cho cửa hàng/SME; H1 "Bạn lo kinh doanh, Fanpage để Phúc Khánh Digital lo."; xưng "bạn/chúng tôi" | `<title>`, H1, H2 | Cao |

## 3. Design system & nhận diện (quan sát, CHƯA khóa)

### 3.1 Màu (CSS custom properties, build production)

| Token | Dark (mặc định) | Light (`[data-theme=light]`) |
|---|---|---|
| --color-canvas | #09090b | #f4f3ee |
| --color-surface | #111113 | #fff |
| --color-elevated | #18181b | #e8e5dd |
| --color-line | #ffffff14 | #18181b24 |
| --color-line-strong | #ffffff29 | #18181b47 |
| --color-line-accent | #e9be5759 | #a162076b |
| --color-fg | #fafafa | #111113 |
| --color-fg-2 | #a1a1aa | #3f3f46 |
| --color-fg-3 | #8e8e98 | #52525b |
| --color-ivory | #f8ecde | #78350f |
| --color-accent | #e9be57 | #a16207 |
| --color-accent-hover | #f2ce72 | #854d0e |
| --color-accent-muted | #e9be5724 | #a1620721 |

`meta theme-color`: #F7F6F2 và #09090B (lưu ý #F7F6F2 ≠ canvas light #f4f3ee — cần làm rõ).
Ngoài ra build có palette Tailwind mặc định (red/orange/amber/emerald/sky/violet/rose/zinc, dạng oklch) — chưa rõ cái nào là màu brand, cái nào chỉ dùng cho trạng thái/minh họa.

### 3.2 Contrast (WCAG 2.x, tính từ HEX trên)

| Cặp | Tỉ lệ | AA chữ thường (4.5) |
|---|---|---|
| dark fg / canvas | 19.06 | PASS |
| dark fg-2 / canvas | 7.76 | PASS |
| dark fg-3 / canvas | 6.13 | PASS |
| dark fg-3 / elevated | 5.46 | PASS |
| dark accent / canvas (và chữ canvas trên nền accent) | 11.34 | PASS |
| light fg / canvas | 16.98 | PASS |
| light fg-3 / canvas | 6.96 | PASS |
| **light accent #a16207 / canvas #f4f3ee** | **4.43** | **FAIL nếu dùng cho chữ thường** (PASS cho chữ lớn ≥ 3.0) |
| light accent / surface #fff | 4.92 | PASS |

Chưa kiểm tra usage thực tế từng cặp → NOT_RUN cho kết luận a11y cuối.

### 3.3 Typography
- Sans: **Be Vietnam Pro** 400/500/600/700 (loaded), biến `--font-be-vietnam`, có fallback metric "Be Vietnam Pro Fallback" (dấu hiệu `next/font`).
- Mono: **IBM Plex Mono** 400/500 loaded, 600 khai báo.
- Body 16px/400; H1 57.6px/700 tại viewport quan sát.
- License font: NOT_RUN (cả hai là font mã nguồn mở phổ biến, nhưng cần xác nhận nguồn tải trong repo).

### 3.4 Logo
- File: `/brand/logo-mark.svg`, `/brand/logo-mark-light.svg`, `/brand/logo-wordmark.svg`, `/brand/logo-wordmark-light.svg`, favicon `/icon.svg`, OG `/brand/og-thumbnail.jpg` (1024×682).
- `logo-mark.svg` (4.8 KB) dùng ~60 màu tông vàng/hổ phách/nâu + gradient (`#gold`, `#arch`, `#inside`, `#clapper`, `#sweep`) — logo dạng minh họa nhiều màu, **không** suy ra được 1 "màu logo" duy nhất. Giữ nguyên file, không vẽ lại.

## 4. Phát hiện chính cần PO biết

1. **F-01 Route flagship chưa tồn tại trên production** (`/thiet-ke-website` 404). Không xác định được "bản demo" mà MASTER_PLAN nhắc tới nằm ở đâu.
2. **F-02 Lệch định vị**: trang chủ đang bán dịch vụ *quản lý Fanpage*, còn dự án flagship là *thiết kế website*. Cần PO quyết định quan hệ giữa hai dịch vụ (điều hướng, footer, CTA, cross-link).
3. **F-03 Đã có `/api/leads`** trên production. MASTER_PLAN §11 giả định "thay mailto bằng pipeline thật" → có thể backend đã có một phần; ADR (S03) phải integrate-first, không viết lại.
4. ~~F-04 `.claude/agents/` thiếu~~ → **ĐÃ GIẢI QUYẾT (v2)**: 21 agent có trong repo. Ghi chú: model trong agent lệch một phần so với BACKLOG (vd. Brand Auditor = `sonnet` trong agent, BACKLOG ghi Antigravity Neon High); Brand Auditor chỉ có Read/Grep/Glob nên không tự chụp screenshot được → cần session có browser.
10. **F-10 (v2) Không có mã nguồn website** trong repo và thư mục được cấp. Mọi kết luận kiến trúc vẫn chỉ từ build production (mục 2).
11. **F-11 (v2) PO bỏ bản demo, làm mới /thiet-ke-website.** Câu hỏi còn lại: làm *bên trong* codebase đang chạy phuckhanh.digital (integrate-first, giữ trang chủ) hay *dự án mới độc lập* trong repo này.
5. **F-05 Token brand chỉ có từ CSS build**; chưa có file:line nguồn → brand-lock chưa đạt tiêu chí "token nguồn + screenshot + contrast".
6. **F-06 Light accent 4.43:1** dưới AA cho chữ thường trên canvas light.
7. **F-07 Thiếu header bảo mật** (HSTS/CSP/XFO) ở response quan sát được — cần DevOps xác minh ở hosting.
8. **F-08 Sitemap chỉ 1 URL**; khi thêm route mới phải cập nhật sitemap/hreflang (G1/G3).
9. **F-09 Tech chưa khóa**: phiên bản Next/React/Node, package manager, DB, hosting (LiteSpeed gợi ý shared hosting/VPS, chưa chắc), CI — tất cả NOT_RUN.

## 5. Điều phối 3 luồng độc lập (D02/D03/D04)

Ba luồng có thể chạy song song sau D01, mỗi luồng một session riêng, không đọc kết luận của nhau trước khi nộp. Hiện chỉ D04 có thể bắt đầu một phần; D02/D03 BLOCKED.

| Ticket | Role / model đề xuất | Input bắt buộc | Write scope | Acceptance | Trạng thái |
|---|---|---|---|---|---|
| D01 Charter + risk log | PM / Opus | Kit (có) + PO xác nhận mục 7 | `docs/agency/00-charter.md`, `risk-log.md` | PO xác nhận mục tiêu, owner, scope | **REVIEW** (báo cáo này là bản nháp) |
| D02 Repo audit + baseline | Tech Lead / Opus (P08) | Source của site đang chạy + base SHA | `docs/agency/01-audit.md` (chỉ docs) | Route map, stack + version, build/lint/test baseline có exit code, file evidence | **BLOCKED (v2)**: repo được cấp không có source website |
| D03 brand-lock.md | Brand Auditor / Antigravity Neon High (P02) hoặc Opus session riêng | Repo (token nguồn) + preview + bản quan sát mục 3 để đối chiếu | `docs/agency/brand-lock.md`, `screenshots/` | Token nguồn file:line, screenshot 390/768/1440, contrast, tách màu thật/đề xuất | **BLOCKED một phần**: có computed style, thiếu source + preview |
| D04 Audience / baseline | BA-CRO / Opus (P01) + Data | Brief PO, quyền analytics (nếu có) | `docs/agency/audience.md` | Persona A/B/C, giả định, data availability ghi rõ | **READY một phần**: làm được persona từ brief; baseline BLOCKED |

Mỗi luồng nộp HANDOFF (ticket, base/head SHA, model thực, lệnh + exit code, bằng chứng, lỗi, blocker, người nhận tiếp). Review độc lập: kết quả D02 do reviewer khác session đối chiếu; D03 do Creative Director + PO duyệt.

## 6. Backlog, dependency, trách nhiệm

Backlog 32 ticket giữ nguyên theo `BACKLOG.csv` (D01–D04 → S01–S04 → C01–C04 → E01–E10 → Q01–Q05 → U01–U02 → R01–R03). Chuỗi phụ thuộc chính:

```
D01 → {D02, D03, D04} → S01 (PRD) → {S02 copy, S03 ADR/API, S04 events}
S02+D03 → C01 concept → C02 design spec ; C01+S03 → C03 motion, C04 3D
S03 → E01 scaffold, E04 BE, E09 CI ; ... → E10 candidate SHA → Q01–Q04 → Q05 → U01 → U02 (PO) → R01 → R02 (PO) → R03
```

Đề xuất điều chỉnh (cần PO duyệt, chưa áp dụng vào CSV):
- **D02 thêm acceptance**: "kiểm tra `/api/leads` hiện có (contract, lưu trữ, thông báo)" vì F-03.
- **D03 thêm acceptance**: "giải thích theme-color #F7F6F2 vs canvas #f4f3ee; xác định usage light accent (F-06)".
- S04/E08: lưu ý không coi click Zalo là lead (đã có trong kit).

RACI G0 (theo MASTER_PLAN §13): BA **R**, Tech Lead **R** (D02), Brand Auditor **R** (D03), PM **A điều phối**, **PO A quyết định** scope/brand/quyền truy cập. Không agent nào tự duyệt kết quả của mình.

## 7. Tiêu chí nghiệm thu G0 (checklist)

| # | Tiêu chí | Kết quả |
|---|---|---|
| G0-1 | PO xác nhận mục tiêu, north star, phạm vi V1 (VI/EN, 3D, form thật) | BLOCKED – chờ PO |
| G0-2 | Inventory kiến trúc từ repo có file evidence + build baseline | BLOCKED – chưa có repo |
| G0-3 | brand-lock.md từ token nguồn + screenshot + contrast | BLOCKED một phần – có computed style (mục 3) |
| G0-4 | Route hiện hữu và route đích được xác nhận | PARTIAL – production đã quét; preview chưa có |
| G0-5 | Risk/dependency log + quyết định PO | DONE (nháp) – mục 4, 8, 9 |
| G0-6 | Audit network/SEO/a11y homepage | PARTIAL – có SEO meta/robots/sitemap/header; chưa chạy Lighthouse/axe (NOT_RUN) |
| G0-7 | Baseline conversion | BLOCKED – chưa có quyền analytics |
| G0-8 | Review độc lập + PO duyệt thật | NOT_RUN |

## 8. Rủi ro

| ID | Rủi ro | Mức | Giảm thiểu |
|---|---|---|---|
| R-01 | Khóa thiết kế/kiến trúc khi chưa có repo | P1 | Không mở S03/C01 trước khi D02/D03 PASS |
| R-02 | Dùng màu từ CSS build làm brand mà token nguồn khác | P1 | D03 đối chiếu file:line |
| R-03 | Viết lại lead backend trùng `/api/leads` có sẵn | P1 | D02 audit API, ADR integrate-first |
| R-04 | Lệch thông điệp Fanpage vs Website làm loãng brand | P2 | PO quyết định Q-03 |
| R-05 | Thiếu cấu hình agent → giao việc không kiểm soát tool/quyền | P2 | Q-05; tạm chạy session riêng theo prompt P0x |
| R-06 | Shared/LiteSpeed hosting có thể không hỗ trợ đầy đủ Next SSR/API/worker outbox | P2 (chưa kiểm chứng) | DevOps xác minh hosting tại D02/S03 |
| R-07 | Contrast light accent | P3 | D03/C02 xử lý, không tự đổi màu |
| R-08 | Thông tin liên hệ công khai chưa được PO xác nhận là chính thức | P2 | Q-06 |

## 9. Quyết định cần Product Owner phê duyệt

- **Q-01 Nguồn repo** (v2): repo + local đã nhận, nhưng chỉ chứa kit. Cần PO cho biết source của phuckhanh.digital nằm ở đâu, hoặc chọn làm dự án độc lập (xem F-11).
- ~~Q-02 Preview~~: PO đã quyết định bỏ demo (v2).
- **Q-03 Định vị**: /thiet-ke-website là dịch vụ mới bên cạnh quản lý Fanpage? Có thêm vào menu/footer/sitemap trang chủ không?
- **Q-04 Brand source**: xác nhận bộ token ở mục 3.1 là brand chính thức, hay có file brand guideline/Figma gốc.
- ~~Q-05~~: đã có trong repo (v2). Ticket D05 đề xuất trước đây không cần nữa.
- **Q-06 Kênh liên hệ**: xác nhận Zalo/hotline 0886 684 778 và phuckhanhdigital@gmail.com là kênh chính thức cho landing mới.
- **Q-07 Phạm vi V1**: giữ cả 3D + EN trong V1 như kit đề xuất?
- **Q-08 Analytics**: có GA4/GTM/khác không, ai cấp quyền đọc.
- **Q-09 Hosting & chi phí**: giữ hosting hiện tại (LiteSpeed) hay chấp nhận đánh giá phương án khác ở G1.
- **Q-10 Điều chỉnh backlog** ở mục 6.

## 10. Handoff

- Ticket / gate: D01 (nháp) + tiền-audit D02/D03 · G0
- Role / model / session: Executive PM · Claude Opus 5.5 · thread "Lập báo cáo G0 Discovery & Audit"
- Base / head SHA: `f73b341` / `f73b341` (không commit gì)
- Approved inputs: chưa có artifact nào được PO duyệt; kit = đề xuất
- File scope / changed files: không sửa repo hay thư mục local (local mount read-only); chỉ tạo `/mnt/project-files/PKD_G0/G0_REPORT.md` (tài liệu); không đụng code/thiết kế/hosting
- Commands / exit codes: `git clone --depth 50` repo (0), `diff -rq` kit (0/1 có khác biệt), `git status`/`git diff` local (0); `find`/`cat` kit (0); `curl https://phuckhanh.digital/` từ cloud → bị proxy chặn (exit 56, không dùng làm bằng chứng); quan sát qua trình duyệt tích hợp: GET `/`, `/robots.txt`, `/sitemap.xml`, `/brand/logo-mark.svg`, 2 file CSS, GET/OPTIONS `/api/leads`, GET `/thiet-ke-website`, `/en/web-design`, `/profile`; tính contrast bằng Python (0)
- Screenshots: NOT_RUN (chưa chụp 390/768/1440 — thuộc D03)
- Known defects: F-06 contrast; F-07 header bảo mật (chưa xác minh)
- Blockers: Q-01 (nguồn code site đang chạy hoặc quyết định làm dự án độc lập)
- Next owner: **PO** duyệt mục 9 → PM mở D02/D03/D04 READY với base SHA

# PKD Agency Starter Kit — v1.0

Đây là bộ khởi tạo, chưa phải code website, chưa kiểm thử trên repo thật. Không copy đè các file hiện hữu.

1. Giải nén vào thư mục riêng. Đọc `docs/agency-kit/MASTER_PLAN.md`.
2. So sánh/merge `CLAUDE.md`, `AGENCY_RULES.md`, `.claude/agents/` vào repo. Copy `docs/agency-kit/`. Các agent chỉ là mẫu; roles read-only không có Bash/browser, chạy bằng session được cấp quyền phù hợp nếu cần evidence.
3. Khởi động Claude Code tại repo, `/model` chọn opus nếu có, chọn Plan Mode. Paste `docs/agency-kit/prompts/P00-pm.md`. Audit read-only trước.
4. Antigravity mở đúng snapshot/worktree, chọn Neon High hoặc model tương đương trong picker; paste P02. Dùng AGENCY_RULES.md làm instructions project (theo giao diện phiên bản đang dùng), không cần chuyển cấu hình Claude sang Antigravity.
5. PO duyệt G0 rồi thực hiện BACKLOG.csv theo dependencies; không chạy toàn bộ agent một lúc. PM cấp write scope và base SHA trước READY. GATES.md và HANDOFF.md là mẫu; REVIEW_TEMPLATE.json chưa có approval.
6. Mọi lệnh shell, package install, chi phí và production action cần quyền phù hợp. Không có automation tự động deploy.

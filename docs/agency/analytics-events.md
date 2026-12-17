# Event dictionary (S04) — không PII

| Event | Trigger | Params | Ghi chú |
|---|---|---|---|
| `page_view` | tải route | locale, theme | |
| `cta_click` | bấm CTA | cta_id, section_id, destination(`zalo`/`form`/`anchor`) | **không phải lead** |
| `audit_complete` | xong interactive audit | answers_count | không gửi câu trả lời tự do |
| `form_start` | focus trường đầu tiên | locale | 1 lần/phiên |
| `form_submit_attempt` | bấm gửi | locale, service | |
| `lead_saved` | nhận 201/200 từ API | service, locale, is_duplicate | lead = event này, đối soát DB |
| `form_error` | 400/429/503/network | error_code | không gửi giá trị trường |
| `locale_switch` | đổi ngôn ngữ | from, to | |

Mẫu số KPI: tỉ lệ lưu lead = `lead_saved` / phiên hợp lệ; lead đủ điều kiện do tư vấn viên đánh dấu trong DB (không đo bằng analytics). Baseline: UNKNOWN (chưa có quyền analytics). Công cụ analytics production: NEEDS_APPROVAL; V1 phát sự kiện qua lớp `track()` không gửi đi đâu khi chưa cấu hình.

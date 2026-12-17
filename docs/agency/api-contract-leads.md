# API contract — POST /api/leads (v1)

Request `application/json`, body ≤ 16KB:

| Field | Kiểu | Bắt buộc | Rule |
|---|---|---|---|
| name | string | không | trim, ≤ 100 |
| phone | string | có | bỏ khoảng trắng/dấu gạch/chấm; hợp lệ theo libphonenumber vùng VN; lưu E.164 |
| websiteUrl | string | không | http/https, ≤ 2048; không fetch |
| service | enum | có | `business` \| `landing` \| `catalog` \| `unsure` |
| message | string | không | ≤ 2000 |
| locale | enum | có | `vi` \| `en` |
| consent | boolean | có | phải `true` |
| idempotencyKey | string | có | UUID v4 |
| company | string | không | honeypot, phải rỗng |
| attribution | object | không | chỉ `utm_source/medium/campaign/content/term`, mỗi cái ≤ 100 |

Responses (`Cache-Control: no-store`):

| Code | Body | Khi nào |
|---|---|---|
| 201 | `{ "leadId": "…", "status": "received" }` | ghi mới thành công |
| 200 | như 201 | trùng idempotencyKey → trả bản cũ, không tạo mới |
| 400 | `{ "error": "validation", "fields": { "<field>": "<code>" } }` | sai dữ liệu; code: `required`, `invalid`, `too_long` |
| 413 | `{ "error": "too_large" }` | body quá giới hạn |
| 415 | `{ "error": "unsupported_media_type" }` | không phải JSON |
| 429 | `{ "error": "rate_limited" }` + `Retry-After` | > 5 yêu cầu/10 phút/IP |
| 503 | `{ "error": "unavailable" }` | lỗi lưu trữ tạm thời |

Honeypot có giá trị → trả 201 giả, không lưu. Không trả stack trace. Log chỉ chứa leadId, mã lỗi, không PII.

Bản ghi: `leads(id, created_at, name, phone_e164, website_url, service, message, locale, consent_at, consent_version, attribution, status='new', idempotency_key UNIQUE)` + `outbox(id, lead_id, state, attempts, next_retry_at)` trong cùng transaction.

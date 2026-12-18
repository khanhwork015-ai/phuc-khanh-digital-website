/** Rate limit cửa sổ cố định trong bộ nhớ (một instance). Production cần store dùng chung. */
export class RateLimiter {
  private hits = new Map<string, { count: number; resetAt: number }>();
  constructor(private limit: number, private windowMs: number) {}

  check(key: string, now = Date.now()): { ok: true } | { ok: false; retryAfterSec: number } {
    const entry = this.hits.get(key);
    if (!entry || entry.resetAt <= now) {
      this.hits.set(key, { count: 1, resetAt: now + this.windowMs });
      return { ok: true };
    }
    if (entry.count >= this.limit) {
      return { ok: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
    }
    entry.count += 1;
    return { ok: true };
  }
}

export const leadRateLimiter = new RateLimiter(5, 10 * 60 * 1000);

// In-memory limiter: fine for one server. On Vercel use Upstash Redis instead (resets per instance).
const hits = new Map<string, { n: number; reset: number }>();
export function limited(req: Request, key: string, max = 10, windowMs = 60_000) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  const k = `${key}:${ip}`, now = Date.now(), h = hits.get(k);
  if (!h || h.reset < now) { hits.set(k, { n: 1, reset: now + windowMs }); return false; }
  return ++h.n > max;
}

import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { limited } from "@/lib/rate-limit";
export async function POST(req: Request) {
  if (limited(req, "news", 5)) return NextResponse.json({ error: { code: "RATE_LIMIT", message: "Please try again soon." } }, { status: 429 });
  const p = z.object({ email: z.string().trim().email().max(120) }).safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: { code: "VALIDATION", message: "Enter a valid email." } }, { status: 400 });
  await db.newsletterSubscriber.upsert({ where: { email: p.data.email.toLowerCase() }, update: {}, create: { email: p.data.email.toLowerCase() } });
  return NextResponse.json({ ok: true });
}

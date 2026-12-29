import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { limited } from "@/lib/rate-limit";
const body = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  phone: z.string().trim().regex(/^\+?[0-9 ]{9,15}$/, "Enter a valid phone number"),
  email: z.string().trim().email("Enter a valid email").max(120).or(z.literal("")),
  message: z.string().trim().min(2, "Write your message").max(2000),
});
const err = (code: string, message: string, status: number) => NextResponse.json({ error: { code, message } }, { status });
export async function POST(req: Request) {
  if (limited(req, "contact", 5)) return err("RATE_LIMIT", "Too many messages. Please wait a minute.", 429);
  const p = body.safeParse(await req.json().catch(() => null));
  if (!p.success) return err("VALIDATION", p.error.issues[0]?.message ?? "Check your details", 400);
  const { name, phone, email, message } = p.data;
  try {
    // The table has no phone column, so the phone number goes in the subject.
    await db.contactMessage.create({ data: { name, email, subject: `Phone: ${phone}`, message } });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (e) { console.error(e); return err("SERVER", "Your message was not sent. Please try again or call us.", 500); }
}

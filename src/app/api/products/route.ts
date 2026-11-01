import { NextResponse } from "next/server";
import { filterSchema, searchProducts } from "@/lib/catalog";
export async function GET(req: Request) {
  const p = filterSchema.safeParse(Object.fromEntries(new URL(req.url).searchParams));
  if (!p.success) return NextResponse.json({ error: { code: "VALIDATION", issues: p.error.flatten() } }, { status: 400 });
  return NextResponse.json({ ...(await searchProducts(p.data)), page: p.data.page });
}

import type { MetadataRoute } from "next";
import { db } from "@/lib/db";
export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXTAUTH_URL ?? "http://localhost:3000";
  const products = await db.product.findMany({ where: { deletedAt: null, isActive: true }, select: { slug: true, updatedAt: true } });
  return [{ url: base }, ...["products", "services", "about", "contact"].map((p) => ({ url: `${base}/${p}` })), ...products.map((p) => ({ url: `${base}/product/${p.slug}`, lastModified: p.updatedAt }))];
}

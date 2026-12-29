import { z } from "zod";
import type { Prisma } from "@prisma/client";
import { db } from "./db";
export const PAGE_SIZE = 12;
export const filterSchema = z.object({
  q: z.string().trim().max(80).optional(),
  category: z.string().max(60).optional(),
  minPrice: z.coerce.number().min(0).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  inStock: z.enum(["true"]).optional(),
  offer: z.enum(["true"]).optional(),
  sort: z.enum(["price_asc", "price_desc", "newest"]).default("newest"),
  page: z.coerce.number().int().min(1).default(1),
});
export type Filters = z.infer<typeof filterSchema>;
export type ProductCardData = { id: string; slug: string; name: string; unit: string; price: number; comparePrice: number | null; stock: number; category: string; image: string | null };
type Row = Prisma.ProductGetPayload<{ include: { category: true; images: true } }>;
export const toCard = (p: Row): ProductCardData => ({
  id: p.id, slug: p.slug, name: p.name, unit: p.unit, price: Number(p.price),
  comparePrice: p.comparePrice == null ? null : Number(p.comparePrice), stock: p.stock,
  category: p.category.name, image: p.images[0]?.url ?? null,
});
export async function searchProducts(v: Filters) {
  const where: Prisma.ProductWhereInput = {
    deletedAt: null, isActive: true,
    ...(v.q && { name: { contains: v.q, mode: "insensitive" } }),
    ...(v.category && { category: { slug: v.category } }),
    ...(v.inStock && { stock: { gt: 0 } }),
    ...(v.offer && { isOffer: true }),
    ...((v.minPrice != null || v.maxPrice != null) && { price: { gte: v.minPrice, lte: v.maxPrice } }),
  };
  const orderBy: Prisma.ProductOrderByWithRelationInput =
    v.sort === "price_asc" ? { price: "asc" } : v.sort === "price_desc" ? { price: "desc" } : { createdAt: "desc" };
  const [rows, total] = await Promise.all([
    db.product.findMany({ where, orderBy: [orderBy, { id: "asc" }], take: PAGE_SIZE, skip: (v.page - 1) * PAGE_SIZE, include: { category: true, images: { orderBy: { position: "asc" }, take: 1 } } }),
    db.product.count({ where }),
  ]);
  return { items: rows.map(toCard), total, pages: Math.max(1, Math.ceil(total / PAGE_SIZE)) };
}

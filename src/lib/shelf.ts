import { unstable_cache } from "next/cache";
import { db } from "./db";

// Everything the public pages show from the database. Kept for a minute, so pages stay fast and changes
// made in Supabase appear shortly after. Prices and stock are always checked again when someone orders.
const SECONDS = 60;

export type Variant = { id: string; slug: string; name: string; label: string; unit: string; price: number; stock: number; image: string | null };
/** One card on the Products page: a product with all its flavours and sizes. */
export type ShelfProduct = { name: string; category: string; variants: Variant[] };

// Flavours are separate products in the database, named "Inyange juice, Mango".
// The part before the comma groups them into one card; the part after it is the flavour.
const split = (name: string) => {
  const i = name.indexOf(", ");
  return i < 0 ? { base: name, flavour: "" } : { base: name.slice(0, i), flavour: name.slice(i + 2) };
};

const loadShelf = unstable_cache(async (): Promise<ShelfProduct[]> => {
  const rows = await db.product.findMany({
    where: { deletedAt: null, isActive: true },
    orderBy: [{ category: { sortOrder: "asc" } }, { name: "asc" }, { price: "asc" }, { id: "asc" }],
    include: { category: true, images: { orderBy: { position: "asc" }, take: 1 } },
  });
  const cards = new Map<string, ShelfProduct>();
  for (const r of rows) {
    const { base, flavour } = split(r.name);
    const key = `${r.categoryId}|${base}`;
    const card = cards.get(key) ?? { name: base, category: r.category.name, variants: [] };
    card.variants.push({ id: r.id, slug: r.slug, name: r.name, label: flavour, unit: r.unit, price: Number(r.price), stock: r.stock, image: r.images[0]?.url ?? null });
    cards.set(key, card);
  }
  for (const c of cards.values()) {
    const sizes = new Set(c.variants.map((v) => v.unit)).size > 1;
    for (const v of c.variants) v.label = !v.label ? v.unit : sizes ? `${v.label} ${v.unit}` : v.label;
  }
  return [...cards.values()];
}, ["shelf"], { revalidate: SECONDS });

const loadZones = unstable_cache(async () => {
  const zones = await db.deliveryZone.findMany({ where: { active: true }, orderBy: { fee: "asc" } });
  return zones.map((z) => ({ name: z.name, fee: Number(z.fee), freeAbove: z.freeAbove == null ? null : Number(z.freeAbove) }));
}, ["zones"], { revalidate: SECONDS });

// If the database can't be reached, pages still open: they get null and leave that part out.
const safe = async <T,>(what: string, load: () => Promise<T>) => {
  try { return await load(); } catch (e) { console.error(`Could not load ${what}`, e); return null; }
};
export const getShelf = () => safe("products", loadShelf);
export const getZones = () => safe("delivery areas", loadZones);

/** How many products (each flavour and size counts as one). */
export const countProducts = (shelf: ShelfProduct[]) => shelf.reduce((n, p) => n + p.variants.length, 0);

/** Share of products per category, in percent, for the charts. */
export function categoryShare(shelf: ShelfProduct[]) {
  const colours = ["#ff6a13", "#0b0b0b", "#ff9a5c", "#6b6b6b", "#cfcfcf", "#ffb98a", "#bdbdbd"];
  const total = countProducts(shelf);
  return [...new Set(shelf.map((p) => p.category))].map((l, i) => ({
    l, c: colours[i % colours.length], v: Math.round((countProducts(shelf.filter((p) => p.category === l)) / total) * 100),
  }));
}

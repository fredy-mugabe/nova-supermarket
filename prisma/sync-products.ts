// Copies the products in src/lib/site.ts into the shop database. Run: npm run db:products
// Safe to run again after changing names, prices or photos: it never changes stock you already have.
import { PrismaClient } from "@prisma/client";
import { PRODUCTS } from "../src/lib/site";

const db = new PrismaClient();

// Stock given to a product the first time it is added. Set the real numbers in the database.
const STARTING_STOCK = 20;

// Category name in site.ts -> category slug in the database.
const CATEGORY: Record<string, string> = {
  Pantry: "pantry", "Dairy & eggs": "dairy", Bakery: "bakery", Drinks: "drinks", Household: "household",
};

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Every flavour or size becomes its own shop product, because each has its own price and stock.
const rows = PRODUCTS.flatMap((p) =>
  (p.options?.values ?? [null]).map((c) => {
    const unit = c?.unit ?? p.unit;
    const sizeOnly = !c || c.name === c.unit;
    const slug = slugify([p.id, sizeOnly ? "" : c.name, unit].join(" "));
    return {
      id: `site_${slug}`, slug, unit,
      name: sizeOnly ? p.name : `${p.name}, ${c.name}`,
      price: c?.price ?? p.price,
      image: c?.image ?? p.image,
      category: p.category,
    };
  })
);

async function main() {
  const ids = rows.map((r) => r.id);
  if (new Set(ids).size !== ids.length) throw new Error("Two products have the same name and size in site.ts.");
  const tooLong = ids.find((id) => id.length > 40); // the order API accepts ids up to 40 characters
  if (tooLong) throw new Error(`Product id is too long: ${tooLong}`);

  const categories = new Map((await db.category.findMany()).map((c) => [c.slug, c.id]));
  const categoryId = (name: string) => {
    const id = categories.get(CATEGORY[name]);
    if (!id) throw new Error(`No database category for "${name}". Add it to CATEGORY in prisma/sync-products.ts.`);
    return id;
  };

  // One transaction: either everything is updated or nothing is.
  const results = await db.$transaction([
    // Hide sample products and products no longer in site.ts. They stay in the database, so old orders still work.
    db.product.updateMany({
      where: { OR: [{ id: { startsWith: "prd_" } }, { id: { startsWith: "site_", notIn: ids } }], deletedAt: null },
      data: { deletedAt: new Date() },
    }),
    ...rows.flatMap((r) => {
      const data = { name: r.name, slug: r.slug, unit: r.unit, price: r.price, categoryId: categoryId(r.category), deletedAt: null };
      const imageId = `img_${r.id}`;
      return [
        db.product.upsert({ where: { id: r.id }, update: data, create: { id: r.id, ...data, stock: STARTING_STOCK } }),
        r.image
          ? db.productImage.upsert({
              where: { id: imageId },
              update: { url: r.image, alt: r.name },
              create: { id: imageId, productId: r.id, url: r.image, alt: r.name },
            })
          : db.productImage.deleteMany({ where: { id: imageId } }),
      ];
    }),
  ]);
  console.log(`${rows.length} products synced, ${(results[0] as { count: number }).count} old products hidden.`);
}

main()
  .catch((e) => { console.error(e instanceof Error ? e.message : e); process.exitCode = 1; })
  .finally(() => db.$disconnect());

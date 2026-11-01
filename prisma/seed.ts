import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import data from "./seed-data.json";
const db = new PrismaClient();
async function main() {
  for (const c of data.categories)
    await db.category.upsert({ where: { slug: c.slug }, update: {}, create: c });
  for (const { category, ...p } of data.products) {
    const cat = await db.category.findUniqueOrThrow({ where: { slug: category } });
    await db.product.upsert({ where: { slug: p.slug }, update: {}, create: { ...p, categoryId: cat.id } });
  }
  if (!(await db.deliveryZone.count()))
    await db.deliveryZone.createMany({ data: [
      { name: "Kigali Central", fee: 1500, freeAbove: 25000 },
      { name: "Greater Kigali", fee: 3000, freeAbove: 40000 }] });
  await db.promoCode.upsert({ where: { code: "WELCOME10" }, update: {}, create: { code: "WELCOME10", percentOff: 10, minSpend: 5000 } });
  const { ADMIN_EMAIL: email, ADMIN_PASSWORD: pw } = process.env;
  if (email && pw)
    await db.user.upsert({ where: { email }, update: { role: "ADMIN" },
      create: { email, name: "NOVA Admin", role: "ADMIN", passwordHash: await bcrypt.hash(pw, 12) } });
  console.log("Seeded", data.products.length, "products");
}
main().finally(() => db.$disconnect());

/** Dark background for the shop, product, basket, checkout and order pages, which use white text. */
export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-[#0b0b0b] pb-24 text-white">{children}</div>;
}

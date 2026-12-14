export const SITE = {
  name: "NOVA Supermarket",
  phone: "+250 793 515 522",
  whatsapp: "250793515522", // digits only, with country code
  email: "hello@novasupermarket.rw", // TODO
  address: "KG 7 Ave, Kigali, Rwanda", // TODO
  hours: "Mon–Sun, 7:00–21:00",
};

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
];

export const formatRWF = (n: number) => `RWF ${n.toLocaleString("en-US")}`;

export type Product = {
  id: string; name: string; unit: string; price: number;
  category: string; emoji: string; image?: string; // put files in public/products/
};

// Sample prices: edit to match your shelves.
export const PRODUCTS: Product[] = [
  { id: "rice", name: "Majura rice (from Tanzania)", unit: "1 kg", price: 1400, category: "Pantry", emoji: "🍚", image: "/products/rice.jpg" },
  { id: "sugar", name: "Irovo sugar", unit: "1 kg", price: 1800, category: "Pantry", emoji: "🧂", image: "/products/sugar.jpg" },
  { id: "oil", name: "Sunseed cooking oil", unit: "1 L", price: 3200, category: "Pantry", emoji: "🫗", image: "/products/oil.jpg" },
  { id: "flour", name: "Maize flour", unit: "2 kg", price: 2600, category: "Pantry", emoji: "🌽", image: "/products/flour.jpg" },
  { id: "tomato-paste", name: "Sorwatom tomato paste", unit: "1 tin", price: 1200, category: "Pantry", emoji: "🍅", image: "/products/tomato-paste.jpg" },
  { id: "potato", name: "Irish potatoes", unit: "1 kg", price: 600, category: "Fresh produce", emoji: "🥔", image: "/products/potato.jpg" },
  { id: "banana", name: "Sweet bananas", unit: "bunch", price: 1500, category: "Fresh produce", emoji: "🍌", image: "/products/banana.jpg" },
  { id: "avocado", name: "Avocados", unit: "3 pcs", price: 900, category: "Fresh produce", emoji: "🥑", image: "/products/avocado.jpg" },
  { id: "milk", name: "Inyange milk", unit: "1 L", price: 1100, category: "Dairy & eggs", emoji: "🥛", image: "/products/milk.jpg" },
  { id: "eggs", name: "Eggs", unit: "tray of 30", price: 6000, category: "Dairy & eggs", emoji: "🥚", image: "/products/eggs.jpg" },
  { id: "bread", name: "Simba bread", unit: "loaf", price: 800, category: "Bakery", emoji: "🍞", image: "/products/bread.jpg" },
  { id: "water", name: "NIL water", unit: "1.5 L", price: 1000, category: "Drinks", emoji: "💧", image: "/products/water.jpg" },
  { id: "juice", name: "Inyange juice", unit: "1 L", price: 1500, category: "Drinks", emoji: "🧃", image: "/products/juice.jpg" },
  { id: "soap", name: "Meru laundry soap", unit: "800 g", price: 1200, category: "Household", emoji: "🧼", image: "/products/soap.jpg" },
];
export const CATEGORIES = ["All", ...Array.from(new Set(PRODUCTS.map((p) => p.category)))];

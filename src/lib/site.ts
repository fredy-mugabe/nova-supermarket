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

export type Choice = { name: string; image?: string; unit?: string; price?: number };

export type Product = {
  id: string; name: string; unit: string; price: number;
  category: string; emoji: string; image?: string; // put files in public/products/
  // Optional choices, e.g. juice flavours. The customer picks one and it goes into the WhatsApp order.
  // A choice can have its own photo, size and price. When two or more choices have photos, the card becomes a photo slider.
  options?: { label: string; values: Choice[] };
};

// Prices in RWF. A choice with its own price (e.g. a bigger size) overrides the product price.
export const PRODUCTS: Product[] = [
  { id: "rice", name: "Majura rice (from Tanzania)", unit: "25 kg", price: 50000, category: "Pantry", emoji: "🍚", image: "/products/rice.avif" },
  { id: "sugar", name: "Illovo sugar", unit: "1 kg", price: 2300, category: "Pantry", emoji: "🧂", image: "/products/sugar.webp" },
  { id: "oil", name: "Sunseed cooking oil", unit: "1 L", price: 5000, category: "Pantry", emoji: "🫗", image: "/products/oil.webp", options: { label: "Size", values: [
    { name: "1 L", unit: "1 L", price: 5000, image: "/products/oil-1l.webp" },
    { name: "5 L", unit: "5 L", price: 25000, image: "/products/oil.webp" },
  ] } },
  { id: "tomato-paste", name: "Sorwatom tomato paste", unit: "1 sachet", price: 500, category: "Pantry", emoji: "🍅", image: "/products/tomato-paste.webp" },
  { id: "milk", name: "Inyange milk chocolate", unit: "1 L", price: 3500, category: "Dairy & eggs", emoji: "🥛", image: "/products/milk.jpg" },
  { id: "bread", name: "Simba bread", unit: "loaf", price: 1700, category: "Bakery", emoji: "🍞", image: "/products/bread.webp", options: { label: "Type", values: [
    { name: "Sweet", image: "/products/bread.webp" },
    { name: "Salted", image: "/products/bread-salted.webp" },
  ] } },
  { id: "water", name: "NIL water", unit: "1.5 L", price: 1300, category: "Drinks", emoji: "💧", image: "/products/water.avif", options: { label: "Size", values: [
    { name: "1.5 L", unit: "1.5 L", price: 1300, image: "/products/water-1.5l.png" },
    { name: "500 ml", unit: "500 ml", price: 600, image: "/products/water.avif" },
  ] } },
  { id: "juice", name: "Inyange juice", unit: "1 L", price: 3000, category: "Drinks", emoji: "🧃", image: "/products/juice.jpg", options: { label: "Flavour", values: [
    { name: "Passion", image: "/products/juice-passion.jpg" },
    { name: "Apple", unit: "500 ml", price: 1300, image: "/products/juice-apple-500ml.jpg" },
    { name: "Apple", unit: "1 L", image: "/products/juice-apple-1l.webp" },
    { name: "Cocktail", image: "/products/juice-cocktail.webp" },
    { name: "Mango", unit: "500 ml", price: 1300, image: "/products/juice-mango-500ml.avif" },
    { name: "Mango", unit: "1 L", image: "/products/juice-mango-1l.webp" },
  ] } },
  { id: "delmonte", name: "Del Monte juice", unit: "1 L", price: 5000, category: "Drinks", emoji: "🧃", image: "/products/delmonte-passion.webp", options: { label: "Flavour", values: [
    { name: "Passion", image: "/products/delmonte-passion.webp" },
    { name: "Apple", image: "/products/delmonte-apple.avif" },
    { name: "Mixed berry", image: "/products/delmonte-mixed-berry.jpg" },
    { name: "Tropical", image: "/products/delmonte-tropical.webp" },
    { name: "Mango", image: "/products/delmonte-mango.webp" },
  ] } },
  { id: "frosti", name: "Frosti fruit drink", unit: "1 L", price: 3500, category: "Drinks", emoji: "🧃", image: "/products/frosti-mango.webp", options: { label: "Flavour", values: [
    { name: "Mango", image: "/products/frosti-mango.webp" },
    { name: "Jolly berries", image: "/products/frosti-jolly-berries.webp" },
    { name: "Tropical", image: "/products/frosti-tropical.avif" },
  ] } },
  { id: "gofrut", name: "Gofrut fruit drink", unit: "1 L", price: 3500, category: "Drinks", emoji: "🧃", image: "/products/gofrut-orange.jpg", options: { label: "Flavour", values: [
    { name: "Lemon mint", image: "/products/gofrut-lemon-mint.jpg" },
    { name: "Mango", image: "/products/gofrut-mango.avif" },
    { name: "Apple", image: "/products/gofrut-apple.avif" },
    { name: "Orange", image: "/products/gofrut-orange.jpg" },
  ] } },
  { id: "fruitville", name: "FruitVille fruit drink", unit: "500 ml", price: 1500, category: "Drinks", emoji: "🧃", image: "/products/fruitville-mango.jpg", options: { label: "Flavour", values: [
    { name: "Mango", image: "/products/fruitville-mango.jpg" },
    { name: "Apple", image: "/products/fruitville-apple.webp" },
    { name: "Strawberry banana", image: "/products/fruitville-strawberry-banana.webp" },
    { name: "Pineapple", image: "/products/fruitville-pineapple.jpg" },
    { name: "Guava", image: "/products/fruitville-guava.jpg" },
    { name: "Tropical", image: "/products/fruitville-tropical.avif" },
    { name: "Orange", image: "/products/fruitville-orange.jpg" },
  ] } },
  { id: "soap", name: "Meru laundry soap", unit: "800 g", price: 3000, category: "Household", emoji: "🧼", image: "/products/soap.jpg" },
];
export const CATEGORIES = ["All", ...Array.from(new Set(PRODUCTS.map((p) => p.category)))];

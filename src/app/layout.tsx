// MERGE NOTE: if your current layout.tsx has providers (cart, etc.), keep them and just add the new parts.
import type { Metadata, Viewport } from "next";
import { Oswald, Outfit } from "next/font/google";
import "./globals.css";
import "./design.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import ScrollProgress from "@/components/ScrollProgress";
import Providers from "@/components/Providers";

const display = Oswald({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display" });
const body = Outfit({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "NOVA Supermarket",
  description: "Fresh food and everyday essentials in Kigali, priced in RWF.",
  appleWebApp: { capable: true, title: "NOVA", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#0a0a0a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="overflow-x-hidden bg-[#fafaf8] font-body text-[#111111] antialiased">
        <Providers>
          <ScrollProgress />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <MobileBar />
        </Providers>
      </body>
    </html>
  );
}

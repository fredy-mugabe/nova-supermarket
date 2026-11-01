import type { Metadata } from "next";
import { Bricolage_Grotesque, Manrope } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import "./globals.css";
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const body = Manrope({ subsets: ["latin"], variable: "--font-body" });
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL ?? "http://localhost:3000"),
  title: { default: "NOVA Supermarket: Fresh food, made easy", template: "%s | NOVA Supermarket" },
  description: "Order groceries online for home delivery or store pickup in Kigali.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className={`${display.variable} ${body.variable}`}><body>
    <Providers><Header />{children}<Footer /></Providers></body></html>);
}

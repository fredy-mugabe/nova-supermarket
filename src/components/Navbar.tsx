"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/site";
import BasketLink from "./BasketLink";

export default function Navbar() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);

  const isActive = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-[max(1rem,env(safe-area-inset-top))]">
      <nav
        aria-label="Main"
        className={`glass-dark w-full max-w-5xl text-white transition-all duration-500 ${open ? "rounded-[2rem]" : "rounded-full"} ${
          scrolled ? "py-1.5 shadow-[0_12px_40px_-12px_rgba(0,0,0,.6)]" : "py-3"
        }`}
      >
        <div className="flex items-center justify-between pl-5 pr-3">
          <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold tracking-tight">
            <Image src="/logo.png" alt="" width={1000} height={673} className="h-9 w-auto" />
            NOVA
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {NAV.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`block rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                    isActive(l.href) ? "bg-gradient-to-r from-[#ff6a13] to-[#ff9a3c] text-[#0a0a0a]" : "text-white/75 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
          <BasketLink />
          {/* The wrapper hides the button on phones, because btn-orange sets its own display. */}
          <div className="hidden md:block">
            <Link href="/products" className="rounded-full btn-orange px-5 py-2 text-sm">Shop now</Link>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle menu"
            className="grid h-11 w-11 place-items-center rounded-full hover:bg-white/10 md:hidden"
          >
            <span className="relative block h-3.5 w-5">
              <span className={`absolute left-0 h-0.5 w-5 bg-white transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1.5 h-0.5 w-5 bg-white transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-0.5 w-5 bg-white transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
          </div>
        </div>

        <div className={`grid transition-all duration-500 md:hidden ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
          <ul className="overflow-hidden px-3">
            {NAV.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`my-1 block rounded-2xl px-4 py-3 font-medium ${isActive(l.href) ? "bg-gradient-to-r from-[#ff6a13] to-[#ff9a3c] text-[#0a0a0a]" : "text-white/85"}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="pb-3 pt-1">
              <Link href="/products" className="btn-orange block rounded-2xl px-4 py-3">Shop now</Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}

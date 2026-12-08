"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/listings", label: "Estates" },
  { href: "/#market", label: "Market" },
  { href: "/#lifestyle", label: "Lifestyle" },
  { href: "/#compliance", label: "IDX" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? "bg-obsidian/85 backdrop-blur-xl border-b border-white/10" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="font-serif text-2xl tracking-wide text-white">
          Aurelian <span className="text-gold">Estates</span>
        </Link>
        <ul className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-sm text-white/80 transition-colors hover:text-gold">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <Link
            href="/listings"
            className="hidden rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-obsidian transition hover:bg-[#d4b370] sm:inline-block"
          >
            Private Consultation
          </Link>
          <button aria-label="Toggle menu" className="text-white md:hidden" onClick={() => setOpen((o) => !o)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden px-6 md:hidden"
          >
            {links.map((l) => (
              <li key={l.href} className="border-t border-white/10 py-4">
                <Link href={l.href} onClick={() => setOpen(false)} className="text-white/90">
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="pb-5">
              <Link href="/listings" className="inline-block rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-obsidian">
                Private Consultation
              </Link>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { GoldRevealText } from "./MotionPrimitives";

const types = ["All", "Luxury Villa", "Single Family", "Condo", "Townhouse"];
const prices = [
  { label: "Any price", value: "" },
  { label: "Up to $2M", value: "2000000" },
  { label: "Up to $5M", value: "5000000" },
  { label: "Up to $9M", value: "9000000" },
];

export default function HeroSection() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [type, setType] = useState("All");
  const [maxPrice, setMaxPrice] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (q.trim()) p.set("q", q.trim());
    if (type !== "All") p.set("type", type);
    if (maxPrice) p.set("maxPrice", maxPrice);
    router.push(`/listings${p.size ? `?${p}` : ""}`);
  };

  const field = "w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/60 outline-none focus:border-gold";

  return (
    <section className="relative flex min-h-screen items-end overflow-hidden bg-obsidian">
      <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}>
        <Image
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85"
          alt="Ultra-luxury modern estate at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/50 to-obsidian/30" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-40">
        <GoldRevealText
          lines={["Residences of", "rare distinction."]}
          goldLine={1}
          className="max-w-4xl font-serif text-5xl leading-[1.05] text-white sm:text-7xl lg:text-8xl"
        />
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-6 max-w-xl text-lg text-white/80"
        >
          Search eight signature estates from Beverly Hills to West Vancouver, synced live with the MLS.
        </motion.p>

        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 shadow-2xl backdrop-blur-xl md:grid-cols-[1.5fr_1fr_1fr_auto]"
        >
          <label className="sr-only" htmlFor="loc">Location</label>
          <input id="loc" value={q} onChange={(e) => setQ(e.target.value)} placeholder="City, ZIP or address" className={field} />
          <label className="sr-only" htmlFor="ptype">Property type</label>
          <select id="ptype" value={type} onChange={(e) => setType(e.target.value)} className={`${field} [&>option]:text-obsidian`}>
            {types.map((t) => <option key={t} value={t}>{t === "All" ? "All property types" : t}</option>)}
          </select>
          <label className="sr-only" htmlFor="price">Price range</label>
          <select id="price" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className={`${field} [&>option]:text-obsidian`}>
            {prices.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
          </select>
          <button type="submit" className="flex items-center justify-center gap-2 rounded-xl bg-gold px-7 py-3 text-sm font-semibold text-obsidian transition hover:bg-[#d4b370]">
            <Search size={16} /> Search estates
          </button>
        </motion.form>
      </div>
    </section>
  );
}

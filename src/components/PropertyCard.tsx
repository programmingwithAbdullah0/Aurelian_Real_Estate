"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Bath, BedDouble, ChevronLeft, ChevronRight, Ruler } from "lucide-react";
import type { MLSProperty } from "@/types/property";
import { usd } from "@/lib/format";

export default function PropertyCard({ property: p }: { property: MLSProperty }) {
  const [i, setI] = useState(0);
  const step = (d: number) => (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setI((v) => (v + d + p.photos.length) % p.photos.length);
  };

  return (
    <motion.article layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.5 }}>
      <Link
        href={`/listings/${p.id}`}
        className="group block overflow-hidden rounded-2xl border border-black/5 bg-white shadow-[0_2px_20px_rgba(11,15,23,0.06)] transition duration-500 hover:border-gold hover:shadow-[0_10px_40px_rgba(197,160,89,0.25)]"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-obsidian">
          <Image
            src={p.photos[i]}
            alt={`${p.title}, photo ${i + 1}`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
          <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-obsidian">{p.status}</span>
          <div className="absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
            <button aria-label="Previous photo" onClick={step(-1)} className="rounded-full bg-white/90 p-2 text-obsidian hover:bg-white"><ChevronLeft size={18} /></button>
            <button aria-label="Next photo" onClick={step(1)} className="rounded-full bg-white/90 p-2 text-obsidian hover:bg-white"><ChevronRight size={18} /></button>
          </div>
          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
            {p.photos.map((_, d) => (
              <span key={d} className={`h-1.5 rounded-full transition-all ${d === i ? "w-5 bg-gold" : "w-1.5 bg-white/70"}`} />
            ))}
          </div>
        </div>

        <div className="p-6">
          <p className="text-sm text-slate">{p.city}, {p.state} · {p.propertyType}</p>
          <h3 className="mt-1 font-serif text-2xl text-obsidian">{p.title}</h3>
          <p className="mt-3 text-xl font-semibold text-obsidian">{usd(p.price)}</p>
          <div className="mt-4 flex items-center gap-5 border-t border-black/10 pt-4 text-sm text-slate">
            <span className="flex items-center gap-1.5"><BedDouble size={16} />{p.bedrooms} bd</span>
            <span className="flex items-center gap-1.5"><Bath size={16} />{p.bathrooms} ba</span>
            <span className="flex items-center gap-1.5"><Ruler size={16} />{p.sqft.toLocaleString()} sqft</span>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <span className="flex items-center gap-1 text-sm font-semibold text-obsidian">
              Explore Residence
              <ArrowRight size={16} className="text-gold transition-transform duration-300 group-hover:translate-x-1.5" />
            </span>
          </div>
          <p className="mt-4 text-[11px] text-slate">Listing courtesy of {p.listingAgent.brokerage}</p>
        </div>
      </Link>
    </motion.article>
  );
}

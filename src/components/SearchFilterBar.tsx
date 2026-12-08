"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { motion } from "framer-motion";

const types = ["All", "Luxury Villa", "Single Family", "Condo", "Townhouse"];
const maxPrices = [
  ["", "Any max price"], ["1000000", "$1M"], ["2500000", "$2.5M"], ["5000000", "$5M"], ["9000000", "$9M"],
];
const sorts = [
  ["newest", "Newest"], ["price-desc", "Price: high to low"], ["price-asc", "Price: low to high"], ["sqft-desc", "Largest"],
];

export default function SearchFilterBar({ count }: { count: number }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [pending, start] = useTransition();

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value && value !== "All") next.set(key, value);
    else next.delete(key);
    start(() => router.replace(`${pathname}${next.size ? `?${next}` : ""}`, { scroll: false }));
  };

  const active = params.get("type") ?? "All";
  const sel = "rounded-lg border border-black/10 bg-white px-3 py-2 text-sm outline-none focus:border-gold";

  return (
    <div className="space-y-5">
      <div role="tablist" aria-label="Property type" className="flex flex-wrap gap-2">
        {types.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={active === t}
            onClick={() => set("type", t)}
            className="relative rounded-full px-5 py-2 text-sm font-medium"
          >
            {active === t && <motion.span layoutId="type-pill" className="absolute inset-0 rounded-full bg-obsidian" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
            <span className={`relative ${active === t ? "text-gold" : "text-obsidian"}`}>{t}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <input
          defaultValue={params.get("q") ?? ""}
          onKeyDown={(e) => e.key === "Enter" && set("q", e.currentTarget.value.trim())}
          onBlur={(e) => e.currentTarget.value.trim() !== (params.get("q") ?? "") && set("q", e.currentTarget.value.trim())}
          placeholder="City, ZIP or address"
          aria-label="Location"
          className={`${sel} w-56`}
        />
        <select aria-label="Maximum price" value={params.get("maxPrice") ?? ""} onChange={(e) => set("maxPrice", e.target.value)} className={sel}>
          {maxPrices.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
        <select aria-label="Bedrooms" value={params.get("beds") ?? ""} onChange={(e) => set("beds", e.target.value)} className={sel}>
          <option value="">Any beds</option>
          {[2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}+ beds</option>)}
        </select>
        <select aria-label="Bathrooms" value={params.get("baths") ?? ""} onChange={(e) => set("baths", e.target.value)} className={sel}>
          <option value="">Any baths</option>
          {[2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}+ baths</option>)}
        </select>
        <select aria-label="Sort" value={params.get("sort") ?? "newest"} onChange={(e) => set("sort", e.target.value)} className={`${sel} ml-auto`}>
          {sorts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </div>
      <p className={`text-sm text-slate transition-opacity ${pending ? "opacity-50" : ""}`} aria-live="polite">
        {count} {count === 1 ? "estate" : "estates"} available
      </p>
    </div>
  );
}

"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { MLSProperty } from "@/types/property";
import PropertyCard from "./PropertyCard";

export default function ListingsGrid({ listings }: { listings: MLSProperty[] }) {
  if (listings.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-gold/50 p-16 text-center">
        <p className="font-serif text-2xl">No estates match these filters</p>
        <p className="mt-2 text-sm text-slate">Widen the price range or clear a filter to see more residences.</p>
      </div>
    );
  }
  return (
    <motion.div layout className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      <AnimatePresence mode="popLayout">
        {listings.map((p) => (
          <PropertyCard key={p.id} property={p} />
        ))}
      </AnimatePresence>
    </motion.div>
  );
}

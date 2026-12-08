"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Grid2x2, X } from "lucide-react";

export default function PropertyGallery({ photos, title }: { photos: string[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const go = useCallback((d: number) => setOpen((v) => (v === null ? v : (v + d + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, go]);

  const tile = "relative overflow-hidden rounded-xl bg-obsidian";
  return (
    <>
      <div className="grid h-[320px] grid-cols-4 grid-rows-2 gap-3 sm:h-[480px]">
        <button onClick={() => setOpen(0)} className={`${tile} col-span-4 row-span-2 md:col-span-2`} aria-label="Open photo 1">
          <Image src={photos[0]} alt={`${title} main photo`} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-700 hover:scale-105" />
        </button>
        {photos.slice(1, 5).map((src, n) => (
          <button key={src + n} onClick={() => setOpen(n + 1)} className={`${tile} hidden md:block`} aria-label={`Open photo ${n + 2}`}>
            <Image src={src} alt={`${title} photo ${n + 2}`} fill sizes="25vw" className="object-cover transition duration-700 hover:scale-105" />
            {n === 3 && (
              <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-obsidian">
                <Grid2x2 size={14} /> All photos
              </span>
            )}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} photo gallery`}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian/95 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <button aria-label="Close gallery" className="absolute right-5 top-5 rounded-full bg-white/10 p-3 text-white hover:bg-white/20" onClick={() => setOpen(null)}>
              <X />
            </button>
            <button aria-label="Previous photo" className="absolute left-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20" onClick={(e) => { e.stopPropagation(); go(-1); }}>
              <ChevronLeft />
            </button>
            <AnimatePresence mode="wait">
              <motion.div
                key={open}
                className="relative h-[80vh] w-full max-w-6xl"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35 }}
                onClick={(e) => e.stopPropagation()}
              >
                <Image src={photos[open]} alt={`${title} photo ${open + 1}`} fill sizes="100vw" className="object-contain" />
              </motion.div>
            </AnimatePresence>
            <button aria-label="Next photo" className="absolute right-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20" onClick={(e) => { e.stopPropagation(); go(1); }}>
              <ChevronRight />
            </button>
            <p className="absolute bottom-5 text-sm text-white/70">{open + 1} / {photos.length}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

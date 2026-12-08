import { Suspense } from "react";
import ListingsGrid from "@/components/ListingsGrid";
import SearchFilterBar from "@/components/SearchFilterBar";
import { getListings } from "@/lib/mlsClient";
import type { ListingFilters } from "@/types/property";

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
const num = (v: string | undefined) => (v && !Number.isNaN(Number(v)) ? Number(v) : undefined);

export const metadata = { title: "Estates | Aurelian Estates" };

export default async function ListingsPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const filters: ListingFilters = {
    q: one(sp.q),
    type: one(sp.type),
    minPrice: num(one(sp.minPrice)),
    maxPrice: num(one(sp.maxPrice)),
    beds: num(one(sp.beds)),
    baths: num(one(sp.baths)),
    sort: one(sp.sort) as ListingFilters["sort"],
  };
  const listings = await getListings(filters);

  return (
    <div className="bg-alabaster pb-24 pt-32">
      <div className="mx-auto max-w-7xl px-6">
        <h1 className="font-serif text-5xl text-obsidian">Estates</h1>
        <p className="mb-10 mt-3 text-slate">Search live MLS inventory across the US and Canada.</p>
        <Suspense fallback={null}>
          <SearchFilterBar count={listings.length} />
        </Suspense>
        <div className="mt-10">
          <ListingsGrid listings={listings} />
        </div>
      </div>
    </div>
  );
}

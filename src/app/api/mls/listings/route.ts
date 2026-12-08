import { NextRequest, NextResponse } from "next/server";
import { getListings } from "@/lib/mlsClient";
import type { ListingFilters } from "@/types/property";

const num = (v: string | null) => (v && !Number.isNaN(Number(v)) ? Number(v) : undefined);

export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams;
  const filters: ListingFilters = {
    q: p.get("q") ?? undefined,
    type: p.get("type") ?? undefined,
    minPrice: num(p.get("minPrice")),
    maxPrice: num(p.get("maxPrice")),
    beds: num(p.get("beds")),
    baths: num(p.get("baths")),
    sort: (p.get("sort") as ListingFilters["sort"]) ?? undefined,
  };
  const data = await getListings(filters);
  return NextResponse.json({ count: data.length, data });
}

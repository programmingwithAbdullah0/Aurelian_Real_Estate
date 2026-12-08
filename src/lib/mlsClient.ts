import "server-only";
import { mockListings } from "@/data/mockListings";
import type { ListingFilters, MLSProperty } from "@/types/property";

/**
 * Server-side MLS abstraction.
 * Swap `fetchLiveListings` for a real RESO Web API / SimplyRETS / Bridge call by setting
 * MLS_PROVIDER=live and the MLS_API_* variables in .env.local.
 */
const isLive = () => process.env.MLS_PROVIDER === "live";

async function fetchLiveListings(): Promise<MLSProperty[]> {
  const auth = Buffer.from(`${process.env.MLS_API_USER}:${process.env.MLS_API_KEY}`).toString("base64");
  const res = await fetch(process.env.MLS_API_URL!, {
    headers: { Authorization: `Basic ${auth}` },
    next: { revalidate: 300 },
  });
  if (!res.ok) throw new Error(`MLS feed error: ${res.status}`);
  // TODO: map the provider payload (RESO field names) to MLSProperty.
  return (await res.json()) as MLSProperty[];
}

async function loadAll(): Promise<MLSProperty[]> {
  if (isLive()) {
    try {
      return await fetchLiveListings();
    } catch (e) {
      console.error(e);
    }
  }
  return mockListings;
}

export async function getListings(filters: ListingFilters = {}): Promise<MLSProperty[]> {
  let list = [...(await loadAll())];
  const { q, type, minPrice, maxPrice, beds, baths, sort } = filters;

  if (q) {
    const needle = q.toLowerCase();
    list = list.filter((p) =>
      [p.city, p.state, p.postalCode, p.address, p.title].join(" ").toLowerCase().includes(needle)
    );
  }
  if (type && type !== "All") list = list.filter((p) => p.propertyType === type);
  if (minPrice) list = list.filter((p) => p.price >= minPrice);
  if (maxPrice) list = list.filter((p) => p.price <= maxPrice);
  if (beds) list = list.filter((p) => p.bedrooms >= beds);
  if (baths) list = list.filter((p) => p.bathrooms >= baths);

  switch (sort) {
    case "price-asc": list.sort((a, b) => a.price - b.price); break;
    case "price-desc": list.sort((a, b) => b.price - a.price); break;
    case "sqft-desc": list.sort((a, b) => b.sqft - a.sqft); break;
    default: list.sort((a, b) => b.listedDate.localeCompare(a.listedDate));
  }
  return list;
}

export async function getListingById(id: string): Promise<MLSProperty | null> {
  return (await loadAll()).find((p) => p.id === id) ?? null;
}

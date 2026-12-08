export type PropertyType = "Luxury Villa" | "Single Family" | "Condo" | "Townhouse";
export type ListingStatus = "Active" | "Pending" | "New Listing" | "Exclusive";

export interface ListingAgent {
  name: string;
  brokerage: string;
  phone: string;
  email: string;
}

/** RESO-inspired MLS property model */
export interface MLSProperty {
  id: string;
  title: string;
  price: number;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: "US" | "CA";
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  lotSize: string;
  yearBuilt: number;
  propertyType: PropertyType;
  status: ListingStatus;
  photos: string[];
  description: string;
  features: string[];
  listingAgent: ListingAgent;
  listedDate: string;
  latitude: number;
  longitude: number;
}

export interface ListingFilters {
  q?: string;
  type?: string;
  minPrice?: number;
  maxPrice?: number;
  beds?: number;
  baths?: number;
  sort?: "newest" | "price-asc" | "price-desc" | "sqft-desc";
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { Bath, BedDouble, Calendar, Check, ChevronLeft, MapPin, Ruler, Trees } from "lucide-react";
import PropertyGallery from "@/components/PropertyGallery";
import InquiryForm from "@/components/InquiryForm";
import { FadeUp } from "@/components/MotionPrimitives";
import { usd } from "@/lib/format";
import { getListingById } from "@/lib/mlsClient";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const p = await getListingById((await params).id);
  return { title: p ? `${p.title} | Aurelian Estates` : "Estate not found" };
}

export default async function ListingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = await getListingById(id);
  if (!p) notFound();

  const specs = [
    { Icon: BedDouble, label: "Bedrooms", v: p.bedrooms },
    { Icon: Bath, label: "Bathrooms", v: p.bathrooms },
    { Icon: Ruler, label: "Square feet", v: p.sqft.toLocaleString() },
    { Icon: Trees, label: "Lot size", v: p.lotSize },
    { Icon: Calendar, label: "Year built", v: p.yearBuilt },
  ];
  const d = 0.01;
  const bbox = `${p.longitude - d},${p.latitude - d},${p.longitude + d},${p.latitude + d}`;

  return (
    <div className="bg-alabaster pb-24 pt-28">
      <div className="mx-auto max-w-7xl px-6">
        <Link href="/listings" className="mb-6 inline-flex items-center gap-1 text-sm text-slate hover:text-gold">
          <ChevronLeft size={16} /> All estates
        </Link>
        <PropertyGallery photos={p.photos} title={p.title} />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_380px]">
          <div>
            <FadeUp>
              <span className="rounded-full bg-gold px-3 py-1 text-xs font-semibold text-obsidian">{p.status}</span>
              <h1 className="mt-4 font-serif text-4xl text-obsidian sm:text-6xl">{p.title}</h1>
              <p className="mt-3 flex items-center gap-1.5 text-slate">
                <MapPin size={16} /> {p.address}, {p.city}, {p.state} {p.postalCode}
              </p>
              <p className="mt-6 text-4xl font-semibold text-obsidian">{usd(p.price)}</p>
            </FadeUp>

            <FadeUp>
              <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-5">
                {specs.map(({ Icon, label, v }) => (
                  <div key={label} className="rounded-xl border border-black/5 bg-white p-4">
                    <Icon className="text-gold" size={20} />
                    <p className="mt-2 text-lg font-semibold">{v}</p>
                    <p className="text-xs text-slate">{label}</p>
                  </div>
                ))}
              </div>
            </FadeUp>

            <FadeUp>
              <h2 className="mt-14 font-serif text-3xl">The residence</h2>
              <p className="mt-4 max-w-2xl leading-8 text-obsidian/80">{p.description}</p>
            </FadeUp>

            <FadeUp>
              <h2 className="mt-14 font-serif text-3xl">Amenities</h2>
              <ul className="mt-5 flex flex-wrap gap-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-1.5 rounded-full border border-gold/50 bg-white px-4 py-2 text-sm">
                    <Check size={14} className="text-gold" /> {f}
                  </li>
                ))}
              </ul>
            </FadeUp>

            <FadeUp>
              <h2 className="mt-14 font-serif text-3xl">Neighborhood</h2>
              <iframe
                title={`Map of ${p.city}`}
                loading="lazy"
                className="mt-5 h-72 w-full rounded-2xl border border-black/10"
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${p.latitude},${p.longitude}`}
              />
            </FadeUp>

            <p className="mt-14 border-t border-black/10 pt-6 text-xs leading-relaxed text-slate">
              Listing courtesy of {p.listingAgent.name}, {p.listingAgent.brokerage}. Listed {p.listedDate}. Information is deemed reliable but not guaranteed. IDX data is provided for consumers' personal, non-commercial use. Demo listing.
            </p>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <InquiryForm propertyTitle={p.title} agentName={p.listingAgent.name} />
            <p className="mt-4 text-center text-sm text-slate">
              {p.listingAgent.name} · {p.listingAgent.phone}
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}

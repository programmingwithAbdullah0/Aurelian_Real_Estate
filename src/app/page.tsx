import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Database, ShieldCheck, RefreshCw } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import PropertyCard from "@/components/PropertyCard";
import { AnimatedCounter, FadeUp, StaggerContainer, StaggerItem } from "@/components/MotionPrimitives";
import { getListings } from "@/lib/mlsClient";

export default async function Home() {
  const featured = (await getListings({ sort: "price-desc" })).slice(0, 3);

  return (
    <>
      <HeroSection />

      <section id="market" className="bg-obsidian py-24 text-white">
        <StaggerContainer className="mx-auto grid max-w-7xl gap-10 px-6 text-center md:grid-cols-3">
          {[
            { node: <AnimatedCounter to={2.4} prefix="$" suffix="B+" decimals={1} />, label: "Active MLS volume" },
            { node: <AnimatedCounter to={1250} suffix="+" />, label: "Exclusive listings" },
            { node: <AnimatedCounter to={100} suffix="%" />, label: "Live IDX sync" },
          ].map((s) => (
            <StaggerItem key={s.label} className="border-t border-gold/40 pt-8">
              <p className="font-serif text-6xl text-gold">{s.node}</p>
              <p className="mt-3 text-sm text-white/70">{s.label}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      <section className="bg-alabaster py-24">
        <div className="mx-auto max-w-7xl px-6">
          <FadeUp className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-4xl text-obsidian sm:text-5xl">Signature estates</h2>
              <p className="mt-3 max-w-lg text-slate">Our highest-valued residences, updated directly from the MLS.</p>
            </div>
            <Link href="/listings" className="flex items-center gap-2 font-semibold text-obsidian hover:text-gold">
              View all estates <ArrowRight size={18} />
            </Link>
          </FadeUp>
          <StaggerContainer className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <StaggerItem key={p.id}><PropertyCard property={p} /></StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section id="lifestyle" className="relative flex min-h-[70vh] items-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1400&q=85"
          alt="Infinity pool at a luxury estate"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-obsidian/60" />
        <FadeUp className="relative z-10 mx-auto max-w-7xl px-6 text-white">
          <h2 className="max-w-2xl font-serif text-4xl leading-tight sm:text-6xl">Architecture you live inside, not just look at.</h2>
          <p className="mt-5 max-w-xl text-white/80">Infinity pools, wine cellars, private elevators and homes that run themselves.</p>
          <Link href="/listings?type=Luxury%20Villa" className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-semibold text-obsidian hover:bg-[#d4b370]">
            Explore luxury villas <ArrowRight size={16} />
          </Link>
        </FadeUp>
      </section>

      <section id="compliance" className="bg-alabaster py-24">
        <div className="mx-auto max-w-7xl px-6">
          <FadeUp><h2 className="font-serif text-4xl text-obsidian">Data you can trust</h2></FadeUp>
          <StaggerContainer className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              { Icon: RefreshCw, t: "Live IDX sync", d: "Listings refresh from your MLS feed on a short revalidation window." },
              { Icon: Database, t: "RESO-standard data", d: "Property records follow RESO field names, ready for Web API, SimplyRETS or Bridge." },
              { Icon: ShieldCheck, t: "Compliant attribution", d: "Every listing shows its brokerage and the required IDX disclosures." },
            ].map(({ Icon, t, d }) => (
              <StaggerItem key={t} className="rounded-2xl border border-black/5 bg-white p-8">
                <Icon className="text-gold" size={28} />
                <h3 className="mt-4 font-serif text-xl">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{d}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-obsidian text-white/70">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-serif text-3xl text-white">
            Aurelian <span className="text-gold">Estates</span>
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            Representing exceptional residences across the United States and Canada, with live MLS data and private, concierge-led viewings.
          </p>
        </div>
        <div>
          <p className="mb-4 text-sm font-semibold text-white">Explore</p>
          <ul className="space-y-3 text-sm">
            <li><Link href="/listings" className="hover:text-gold">All estates</Link></li>
            <li><Link href="/listings?type=Luxury%20Villa" className="hover:text-gold">Luxury villas</Link></li>
            <li><Link href="/listings?type=Condo" className="hover:text-gold">Penthouses and condos</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-4 text-sm font-semibold text-white">Contact</p>
          <ul className="space-y-3 text-sm">
            <li>concierge@aurelian-demo.com</li>
            <li>+1 (800) 555-0100</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-6 py-6 text-center text-xs text-white/50">
        Listing data is deemed reliable but not guaranteed. IDX information is provided exclusively for consumers' personal, non-commercial use. Demo listings are fictional.
      </div>
    </footer>
  );
}

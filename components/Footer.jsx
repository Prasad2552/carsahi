import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-32 border-t border-[var(--line)]">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10 py-16">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="font-display text-4xl md:text-5xl font-medium tracking-ultra-tight leading-[0.95]">
              The right car,<br />
              <span className="italic text-terracotta-500">answered.</span>
            </div>
            <p className="mt-6 text-ink-500 max-w-md text-[15px] leading-relaxed">
              CarSahi is built for Indian buyers who are tired of endless spec sheets
              and reviewer opinions. We give you three honest picks — and the trade-offs.
            </p>
          </div>

          <div className="md:col-span-2 md:col-start-8">
            <div className="eyebrow mb-4">Product</div>
            <ul className="space-y-3 text-[15px]">
              <li><Link href="/questionnaire" className="text-ink-700 hover:text-ink-900 transition-colors">Find my car</Link></li>
              <li><Link href="/about" className="text-ink-700 hover:text-ink-900 transition-colors">How it works</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="eyebrow mb-4">The small print</div>
            <p className="text-ink-500 text-[13px] leading-relaxed">
              Prices and specs are indicative and vary by variant, city and promotions.
              Always confirm with the dealer before purchase.
            </p>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[var(--line)] flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div className="text-[13px] text-ink-500">
            © {new Date().getFullYear()} CarSahi. Made for India.
          </div>
          <div className="eyebrow">v1.0 · Honest, by design</div>
        </div>
      </div>
    </footer>
  );
}

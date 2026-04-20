"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import CarCard from "@/components/CarCard";
import CompareTable from "@/components/CompareTable";

export default function ResultsPage() {
  const router = useRouter();
  const [data, setData] = useState(null);
  const [compareIds, setCompareIds] = useState([]);
  const [showCompare, setShowCompare] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const cached = localStorage.getItem("carsahi:lastResult");
      if (!cached) {
        router.replace("/questionnaire");
        return;
      }
      const parsed = JSON.parse(cached);
      setData(parsed);
      if (parsed.results?.length >= 2) {
        setCompareIds([parsed.results[0].car.id, parsed.results[1].car.id]);
      }
    } catch {
      router.replace("/questionnaire");
    }
  }, [router]);

  const toggleCompare = (id) => {
    setCompareIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleShare = async () => {
    const txt =
      data?.results && data.summary
        ? `CarSahi picked: ${data.results
            .map((r) => r.car.brand + " " + r.car.name)
            .join(", ")}. ${data.summary}`
        : "CarSahi — find the right car in 90 seconds.";
    try {
      if (navigator.share) {
        await navigator.share({ title: "My CarSahi recommendations", text: txt, url: window.location.origin });
      } else {
        await navigator.clipboard.writeText(txt + " " + window.location.origin);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }
    } catch {}
  };

  if (!data) {
    return (
      <section className="min-h-[calc(100vh-68px)] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-flex items-center justify-center mb-6">
            <span className="thinking-dot" />
            <span className="thinking-dot" />
            <span className="thinking-dot" />
          </div>
          <p className="eyebrow mt-4">Loading your matches</p>
        </div>
      </section>
    );
  }

  const { results = [], summary } = data;

  if (results.length === 0) {
    return <NoResults />;
  }

  const compareItems = results.filter((r) => compareIds.includes(r.car.id));
  const hasEV = results.some((r) => r.car.fuelTypes.includes("Electric"));

  return (
    <section className="min-h-[calc(100vh-68px)]">
      {/* ── Hero summary banner ── */}
      <div className="border-b border-[var(--line)] bg-[var(--bg-soft)]">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10 py-14 md:py-20">
          <div className="flex items-center gap-2 mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-sage-500 animate-pulse-soft" />
            <span className="eyebrow">Your matches — scored honestly</span>
          </div>

          <h1 className="display-lg text-[40px] md:text-[68px] text-ink-900 leading-[0.95] max-w-3xl">
            Your top{" "}
            <span className="italic text-terracotta-500">
              {results.length} {results.length === 1 ? "match" : "matches"}
            </span>
            , picked for you.
          </h1>

          <p className="mt-5 max-w-2xl text-[16px] md:text-[18px] text-ink-600 leading-relaxed">
            {summary}
          </p>

          {/* Trust chips */}
          <div className="mt-6 flex flex-wrap gap-2">
            <TrustChip icon="shield">No sponsored picks</TrustChip>
            <TrustChip icon="check">Trade-offs included</TrustChip>
            <TrustChip icon="india">Tuned for India</TrustChip>
            {hasEV && <TrustChip icon="bolt">EV options included</TrustChip>}
          </div>

          {/* Action buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              onClick={() => setShowCompare(true)}
              disabled={compareItems.length < 2}
              className={`btn-secondary text-sm !py-2.5 !px-5 ${compareItems.length < 2 ? "opacity-40 cursor-not-allowed" : ""}`}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              Compare{compareItems.length > 0 ? ` (${compareItems.length})` : ""}
            </button>

            <button onClick={handleShare} className="btn-secondary text-sm !py-2.5 !px-5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M16 6l-4-4-4 4M12 2v14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {copied ? "Copied!" : "Share results"}
            </button>

            <Link href="/questionnaire" className="btn-secondary text-sm !py-2.5 !px-5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M3 12a9 9 0 1015-6.7L21 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M21 3v5h-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Try different inputs
            </Link>
          </div>
        </div>
      </div>

      {/* ── Result cards ── */}
      <div className="max-w-[1240px] mx-auto px-6 md:px-10 py-14 md:py-20">
        <div className="stagger space-y-5 md:space-y-7">
          {results.map((item) => (
            <CarCard
              key={item.car.id}
              item={item}
              inCompare={compareIds.includes(item.car.id)}
              onCompareToggle={() => toggleCompare(item.car.id)}
            />
          ))}
        </div>

        {/* ── Get best deal CTA ── */}
        <div className="mt-16 rounded-[28px] border border-terracotta-500/25 bg-terracotta-500/[0.04] p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="max-w-xl">
              <div className="eyebrow !text-terracotta-600 mb-3">Ready to act?</div>
              <h3 className="font-display text-[28px] md:text-[36px] tracking-ultra-tight text-ink-900 leading-tight">
                Get the best deal{" "}
                <span className="italic text-terracotta-500">in your city.</span>
              </h3>
              <p className="mt-3 text-[15px] text-ink-600 leading-relaxed">
                Take your CarSahi results to a dealer near you. Walk in knowing exactly what you want — no spec confusion, no sales pressure.
              </p>
              <ul className="mt-4 space-y-1.5">
                {[
                  "Print or share your top 3 picks",
                  "Ask the dealer to match the variant you need",
                  "Know the trade-offs before you sign",
                ].map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5 text-[13.5px] text-ink-600">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-terracotta-500 mt-0.5 shrink-0">
                      <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              className="shrink-0 btn-primary !bg-terracotta-500 !py-4 !px-7 text-base hover:!bg-terracotta-600"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
              Get best deal in your city
            </button>
          </div>
        </div>

        {/* ── Methodology ── */}
        <div className="mt-8 rounded-[28px] border border-[var(--line)] bg-white/60 p-8 md:p-12">
          <div className="grid md:grid-cols-12 gap-8">
            <div className="md:col-span-5">
              <div className="eyebrow mb-4">How we scored these</div>
              <h3 className="font-display text-[26px] md:text-[34px] tracking-ultra-tight text-ink-900 leading-tight">
                No sponsored picks.<br />
                <span className="italic text-terracotta-500">Just weighted logic.</span>
              </h3>
              <p className="mt-4 text-[13.5px] text-ink-500 leading-relaxed">
                Scores are out of 100 and compared against <em>your</em> requirements — not the whole market. A lower-ranked car isn&apos;t worse; it&apos;s a worse fit for you.
              </p>
            </div>

            <div className="md:col-span-7">
              <ul className="space-y-3.5">
                <MethodRow label="Budget match"       weight="30%" />
                <MethodRow label="Your priorities"    weight="22%" />
                <MethodRow label="Road conditions"    weight="12%" />
                <MethodRow label="Driving usage"      weight="10%" />
                <MethodRow label="Transmission"       weight="10%" />
                <MethodRow label="Fuel type"          weight="8%"  />
                <MethodRow label="Seating + body type" weight="8%" />
              </ul>
            </div>
          </div>
        </div>
      </div>

      {showCompare && compareItems.length >= 2 && (
        <CompareTable items={compareItems} onClose={() => setShowCompare(false)} />
      )}
    </section>
  );
}

/* ── Sub-components ── */

function TrustChip({ children, icon }) {
  const icons = {
    shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />,
    check:  <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />,
    india:  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8" />,
    bolt:   <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />,
  };
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[var(--line)] text-[12px] font-medium text-ink-700">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="text-sage-600">
        {icons[icon]}
      </svg>
      {children}
    </span>
  );
}

function MethodRow({ label, weight }) {
  const pct = parseInt(weight);
  return (
    <li className="flex items-center gap-4">
      <span className="w-40 shrink-0 text-[13.5px] text-ink-700">{label}</span>
      <div className="flex-1 h-[3px] bg-[var(--line)] rounded-full overflow-hidden">
        <div
          className="h-full bg-ink-900 rounded-full"
          style={{ width: `${pct * 3.3}%` }}
        />
      </div>
      <span className="w-10 text-right text-[12.5px] font-mono text-ink-400">{weight}</span>
    </li>
  );
}

function NoResults() {
  return (
    <section className="min-h-[calc(100vh-68px)] flex items-center justify-center px-6">
      <div className="max-w-lg text-center">
        <div className="mb-8 inline-flex w-16 h-16 items-center justify-center rounded-full bg-terracotta-500/10 border border-terracotta-500/20">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-terracotta-500">
            <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.8" />
            <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M8 11h6M11 8v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </div>
        <div className="eyebrow mb-4">No perfect match found</div>
        <h1 className="display-lg text-[38px] md:text-[52px] text-ink-900 leading-tight">
          No car fits{" "}
          <span className="italic text-terracotta-500">all</span>{" "}
          your filters.
        </h1>
        <p className="mt-5 text-[16px] text-ink-600 leading-relaxed">
          Try loosening your budget range, transmission, or fuel preference and run it again. Even small adjustments often unlock great options.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/questionnaire" className="btn-primary">
            Adjust inputs
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <Link href="/" className="btn-secondary">
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}

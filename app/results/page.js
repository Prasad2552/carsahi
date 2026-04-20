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
      // compare top 2 by default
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
          <p className="eyebrow">Loading your matches</p>
        </div>
      </section>
    );
  }

  const { results = [], summary } = data;

  if (results.length === 0) {
    return <NoResults />;
  }

  const compareItems = results.filter((r) => compareIds.includes(r.car.id));

  return (
    <section className="min-h-[calc(100vh-68px)]">
      {/* Hero summary */}
      <div className="border-b border-[var(--line)] bg-[var(--bg-soft)]">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10 py-14 md:py-20">
          <div className="flex items-center gap-2 mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-sage-500" />
            <span className="eyebrow">Your matches — scored honestly</span>
          </div>

          <h1 className="display-lg text-[44px] md:text-[72px] text-ink-900 leading-[0.95] max-w-3xl">
            Three cars, <span className="italic text-terracotta-500">picked for you.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-[16px] md:text-[18px] text-ink-600 leading-relaxed">
            {summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              onClick={() => setShowCompare(true)}
              disabled={compareItems.length < 2}
              className={`btn-secondary ${compareItems.length < 2 ? "opacity-40 cursor-not-allowed" : ""}`}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              Compare {compareItems.length > 0 ? `(${compareItems.length})` : ""}
            </button>

            <button onClick={handleShare} className="btn-secondary">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M16 6l-4-4-4 4M12 2v14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {copied ? "Copied!" : "Share"}
            </button>

            <Link href="/questionnaire" className="btn-secondary">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M3 12a9 9 0 1015-6.7L21 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M21 3v5h-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Try different inputs
            </Link>
          </div>
        </div>
      </div>

      {/* Result cards */}
      <div className="max-w-[1240px] mx-auto px-6 md:px-10 py-14 md:py-20">
        <div className="stagger space-y-6 md:space-y-8">
          {results.map((item) => (
            <CarCard
              key={item.car.id}
              item={item}
              inCompare={compareIds.includes(item.car.id)}
              onCompareToggle={() => toggleCompare(item.car.id)}
            />
          ))}
        </div>

        {/* Methodology note */}
        <div className="mt-20 md:mt-24 rounded-[24px] border border-[var(--line)] bg-white/60 p-8 md:p-12">
          <div className="grid md:grid-cols-12 gap-8">
            <div className="md:col-span-5">
              <div className="eyebrow mb-4">How we scored these</div>
              <h3 className="font-display text-[28px] md:text-[36px] tracking-ultra-tight text-ink-900 leading-tight">
                No sponsored picks.<br />
                <span className="italic text-terracotta-500">Just weighted logic.</span>
              </h3>
            </div>

            <div className="md:col-span-7">
              <ul className="space-y-4">
                <MethodRow label="Budget match" weight="30%" />
                <MethodRow label="Your priorities" weight="22%" />
                <MethodRow label="Road conditions" weight="12%" />
                <MethodRow label="Driving usage" weight="10%" />
                <MethodRow label="Transmission" weight="10%" />
                <MethodRow label="Fuel type" weight="8%" />
                <MethodRow label="Seating + body type" weight="8%" />
              </ul>
              <p className="mt-6 text-[13px] text-ink-500 italic leading-relaxed">
                Scores are out of 100 and compared within <em>your</em> requirements — not against the
                whole market. A lower-ranked car isn't a worse car; it's a worse match for you.
              </p>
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

function MethodRow({ label, weight }) {
  const pct = parseInt(weight);
  return (
    <li className="flex items-center gap-4">
      <span className="w-36 shrink-0 text-[14px] text-ink-700">{label}</span>
      <div className="flex-1 h-[3px] bg-[var(--line)] rounded-full overflow-hidden">
        <div
          className="h-full bg-ink-900 rounded-full"
          style={{ width: `${pct * 3.3}%` }}
        />
      </div>
      <span className="w-10 text-right text-[13px] font-mono text-ink-500">{weight}</span>
    </li>
  );
}

function NoResults() {
  return (
    <section className="min-h-[calc(100vh-68px)] flex items-center justify-center px-6">
      <div className="max-w-xl text-center">
        <div className="eyebrow mb-4">No perfect match</div>
        <h1 className="display-lg text-[44px] md:text-[56px] text-ink-900 leading-tight">
          Nothing in our dataset fits <span className="italic text-terracotta-500">all</span> your filters.
        </h1>
        <p className="mt-6 text-ink-600">
          Try loosening the budget, transmission, or fuel preference and run it again.
        </p>
        <Link href="/questionnaire" className="btn-primary mt-8 inline-flex">
          Adjust inputs
        </Link>
      </div>
    </section>
  );
}

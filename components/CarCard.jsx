"use client";

export default function CarCard({ item, expanded = false, onCompareToggle, inCompare }) {
  const { car, score, rank, reasons, tradeoffs, priceFit } = item;

  return (
    <article
      className={`relative rounded-[24px] border overflow-hidden transition-all duration-500 ${
        rank === 1
          ? "bg-ink-900 text-[var(--bg)] border-ink-900"
          : "bg-white/70 border-[var(--line)]"
      }`}
    >
      {/* Rank badge & score */}
      <div className="relative p-7 md:p-9 pb-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className={`eyebrow mb-3 ${rank === 1 ? "!text-[var(--bg)]/60" : ""}`}>
              {rank === 1 ? "Best overall fit" : rank === 2 ? "Strong runner-up" : "Also worth a look"}
              <span className={`mx-2 ${rank === 1 ? "text-[var(--bg)]/30" : "text-ink-300"}`}>·</span>
              <span>#{rank}</span>
            </div>

            <div className="flex items-baseline gap-2 flex-wrap">
              <span
                className={`text-[13px] ${rank === 1 ? "text-[var(--bg)]/60" : "text-ink-500"}`}
              >
                {car.brand}
              </span>
              <h3
                className={`font-display text-[40px] md:text-[56px] tracking-ultra-tight leading-[0.95] ${
                  rank === 1 ? "text-[var(--bg)]" : "text-ink-900"
                }`}
              >
                {car.name}
              </h3>
            </div>

            <p
              className={`mt-3 text-[15px] md:text-[16px] max-w-xl leading-relaxed ${
                rank === 1 ? "text-[var(--bg)]/70" : "text-ink-600"
              }`}
            >
              {car.summary}
            </p>
          </div>

          {/* Score ring */}
          <ScoreRing score={score} dark={rank === 1} />
        </div>

        {/* Key specs row */}
        <div
          className={`mt-7 grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-6 pt-6 border-t ${
            rank === 1 ? "border-[var(--bg)]/15" : "border-[var(--line)]"
          }`}
        >
          <Stat label="Price" value={`₹${car.priceMin}–${car.priceMax}L`} dark={rank === 1} />
          <Stat label="Mileage" value={`${car.mileage} km/l`} dark={rank === 1} />
          <Stat label="Clearance" value={`${car.groundClearance} mm`} dark={rank === 1} />
          <Stat label="Safety" value={`${car.safetyRating}★ NCAP`} dark={rank === 1} />
        </div>
      </div>

      {/* Why this fits / trade-offs */}
      <div
        className={`px-7 md:px-9 pb-8 grid md:grid-cols-2 gap-8 ${
          rank === 1 ? "" : "bg-[var(--bg-soft)]/70"
        }`}
      >
        <div>
          <div className={`eyebrow mb-4 ${rank === 1 ? "!text-sage-400" : "!text-sage-600"}`}>
            ✦ Why it fits you
          </div>
          <ul className="space-y-3">
            {reasons.map((r, i) => (
              <li key={i} className="flex gap-3">
                <span className={`mt-[7px] shrink-0 w-1 h-1 rounded-full ${rank === 1 ? "bg-sage-400" : "bg-sage-500"}`} />
                <span className={`text-[14.5px] leading-relaxed ${rank === 1 ? "text-[var(--bg)]/85" : "text-ink-700"}`}>
                  {r}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className={`eyebrow mb-4 ${rank === 1 ? "!text-terracotta-400" : "!text-terracotta-600"}`}>
            ○ What you'll miss
          </div>
          <ul className="space-y-3">
            {tradeoffs.length === 0 ? (
              <li className={`text-[14.5px] ${rank === 1 ? "text-[var(--bg)]/60" : "text-ink-500"} italic`}>
                Nothing significant for your requirements.
              </li>
            ) : (
              tradeoffs.map((t, i) => (
                <li key={i} className="flex gap-3">
                  <span className={`mt-[7px] shrink-0 w-1 h-1 rounded-full ${rank === 1 ? "bg-terracotta-400" : "bg-terracotta-500"}`} />
                  <span className={`text-[14.5px] leading-relaxed ${rank === 1 ? "text-[var(--bg)]/85" : "text-ink-700"}`}>
                    {t}
                  </span>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>

      {/* Footer: tags + compare toggle */}
      <div
        className={`px-7 md:px-9 py-5 flex flex-wrap items-center justify-between gap-3 border-t ${
          rank === 1 ? "border-[var(--bg)]/15" : "border-[var(--line)]"
        }`}
      >
        <div className="flex flex-wrap gap-1.5">
          <FitChip priceFit={priceFit} dark={rank === 1} />
          <Chip dark={rank === 1}>{car.bodyType}</Chip>
          <Chip dark={rank === 1}>{car.fuelTypes.join(" · ")}</Chip>
          <Chip dark={rank === 1}>{car.seating} seats</Chip>
        </div>

        <button
          onClick={onCompareToggle}
          className={`text-[13px] font-medium transition-colors flex items-center gap-1.5 ${
            rank === 1
              ? "text-[var(--bg)]/70 hover:text-[var(--bg)]"
              : "text-ink-500 hover:text-ink-900"
          }`}
        >
          {inCompare ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              In comparison
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M4 6h16M4 12h16M4 18h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              Add to compare
            </>
          )}
        </button>
      </div>
    </article>
  );
}

function Stat({ label, value, dark }) {
  return (
    <div>
      <div className={`text-[11px] uppercase tracking-[0.14em] font-mono ${dark ? "text-[var(--bg)]/45" : "text-ink-400"}`}>
        {label}
      </div>
      <div
        className={`mt-1 font-display text-[22px] tracking-tightest leading-none ${
          dark ? "text-[var(--bg)]" : "text-ink-900"
        }`}
      >
        {value}
      </div>
    </div>
  );
}

function Chip({ children, dark }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium ${
        dark
          ? "bg-[var(--bg)]/10 text-[var(--bg)]/80 border border-[var(--bg)]/15"
          : "bg-white border border-[var(--line)] text-ink-600"
      }`}
    >
      {children}
    </span>
  );
}

function FitChip({ priceFit, dark }) {
  const map = {
    perfect: { label: "Perfect price fit", dot: "bg-sage-500" },
    good: { label: "Good price fit", dot: "bg-sage-400" },
    stretch: { label: "Budget stretch", dot: "bg-terracotta-500" },
  };
  const conf = map[priceFit] || map.good;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-medium ${
        dark
          ? "bg-[var(--bg)]/10 text-[var(--bg)] border border-[var(--bg)]/15"
          : "bg-white border border-[var(--line)] text-ink-700"
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${conf.dot}`} />
      {conf.label}
    </span>
  );
}

function ScoreRing({ score, dark }) {
  const r = 32;
  const c = 2 * Math.PI * r;
  const offset = c - (score / 100) * c;

  return (
    <div className="relative shrink-0">
      <svg width="84" height="84" viewBox="0 0 84 84">
        <circle
          cx="42"
          cy="42"
          r={r}
          fill="none"
          stroke={dark ? "rgba(251,249,244,0.15)" : "var(--line)"}
          strokeWidth="4"
        />
        <circle
          cx="42"
          cy="42"
          r={r}
          fill="none"
          stroke={dark ? "#D97757" : "#C75D3F"}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          transform="rotate(-90 42 42)"
          style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.22,1,0.36,1)" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`font-display text-[22px] leading-none tracking-ultra-tight ${dark ? "text-[var(--bg)]" : "text-ink-900"}`}>
          {score}
        </span>
        <span className={`text-[9px] mt-0.5 uppercase tracking-[0.14em] font-mono ${dark ? "text-[var(--bg)]/50" : "text-ink-400"}`}>
          match
        </span>
      </div>
    </div>
  );
}

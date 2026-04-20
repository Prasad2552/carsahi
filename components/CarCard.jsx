"use client";

export default function CarCard({ item, onCompareToggle, inCompare }) {
  const { car, score, rank, reasons, tradeoffs, priceFit, personalSummary, finalVerdict } = item;
  const isEV = car.fuelTypes.includes("Electric");
  const isDark = rank === 1;

  return (
    <article
      className={`relative rounded-[28px] border overflow-hidden transition-all duration-500 ${
        isDark
          ? "bg-ink-900 text-[var(--bg)] border-ink-900 shadow-[0_24px_60px_-20px_rgba(15,14,12,0.35)]"
          : "bg-white border-[var(--line)] shadow-[0_4px_24px_-8px_rgba(15,14,12,0.08)]"
      }`}
    >
      {/* ── Top section: rank, name, personal summary, stats ── */}
      <div className="relative p-7 md:p-10 pb-7">
        {/* Rank row */}
        <div className="flex items-center gap-2 flex-wrap mb-4">
          <span className={`eyebrow ${isDark ? "!text-[var(--bg)]/50" : ""}`}>
            {rank === 1 ? "Best overall fit" : rank === 2 ? "Strong runner-up" : "Also worth a look"}
          </span>
          <span className={isDark ? "text-[var(--bg)]/25 text-[11px]" : "text-ink-300 text-[11px]"}>·</span>
          <span className={`eyebrow ${isDark ? "!text-[var(--bg)]/50" : ""}`}>#{rank}</span>

          {isEV && (
            <span className={`ml-1 inline-flex items-center gap-1 text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-full ${
              isDark
                ? "bg-sage-500/20 text-sage-300 border border-sage-500/20"
                : "bg-sage-500/10 text-sage-600 border border-sage-500/20"
            }`}>
              ⚡ Electric
            </span>
          )}
        </div>

        {/* Brand + name + score ring */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <p className={`text-[13px] mb-1 ${isDark ? "text-[var(--bg)]/50" : "text-ink-400"}`}>
              {car.brand}
            </p>
            <h3 className={`font-display text-[42px] md:text-[56px] tracking-ultra-tight leading-[0.92] ${
              isDark ? "text-[var(--bg)]" : "text-ink-900"
            }`}>
              {car.name}
            </h3>

            {/* Personalised summary — the key "why this car for you" moment */}
            {personalSummary && (
              <p className={`mt-3 text-[14.5px] leading-relaxed italic max-w-lg ${
                isDark ? "text-[var(--bg)]/72" : "text-ink-600"
              }`}>
                {personalSummary}
              </p>
            )}
          </div>

          <ScoreRing score={score} dark={isDark} />
        </div>

        {/* Key stats row */}
        <div className={`mt-7 pt-6 grid grid-cols-2 md:grid-cols-4 gap-y-5 gap-x-6 border-t ${
          isDark ? "border-[var(--bg)]/10" : "border-[var(--line)]"
        }`}>
          <Stat label="Price" value={`₹${car.priceMin}–${car.priceMax}L`} dark={isDark} />
          <Stat
            label={isEV ? "Range" : "Mileage"}
            value={isEV ? `${car.mileage} km` : `${car.mileage} km/l`}
            dark={isDark}
          />
          <Stat label="Clearance" value={`${car.groundClearance} mm`} dark={isDark} />
          <Stat label="Safety" value={`${car.safetyRating}★ NCAP`} dark={isDark} />
        </div>
      </div>

      {/* ── Pros & Cons ── */}
      <div className="px-7 md:px-10 pb-7 grid md:grid-cols-2 gap-3">
        {/* Why it fits */}
        <div className={`rounded-2xl p-5 md:p-6 ${
          isDark
            ? "bg-sage-500/10 border border-sage-500/15"
            : "bg-sage-500/[0.07] border border-sage-500/20"
        }`}>
          <div className="flex items-center gap-2 mb-4">
            <svg
              width="15" height="15" viewBox="0 0 24 24" fill="none"
              className={isDark ? "text-sage-400" : "text-sage-600"}
            >
              <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className={`eyebrow ${isDark ? "!text-sage-400" : "!text-sage-600"}`}>
              Why it fits you
            </span>
          </div>
          <ul className="space-y-3">
            {reasons.map((r, i) => (
              <li key={i} className="flex gap-3 items-start">
                <span className={`mt-[8px] shrink-0 w-[5px] h-[5px] rounded-full ${isDark ? "bg-sage-400" : "bg-sage-500"}`} />
                <span className={`text-[13.5px] leading-relaxed ${isDark ? "text-[var(--bg)]/85" : "text-ink-700"}`}>
                  {r}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* What you'll miss */}
        <div className={`rounded-2xl p-5 md:p-6 ${
          isDark
            ? "bg-terracotta-500/10 border border-terracotta-500/15"
            : "bg-terracotta-500/[0.05] border border-terracotta-500/15"
        }`}>
          <div className="flex items-center gap-2 mb-4">
            <svg
              width="15" height="15" viewBox="0 0 24 24" fill="none"
              className={isDark ? "text-terracotta-400" : "text-terracotta-600"}
            >
              <path
                d="M12 9v4M12 17h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
                stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
              />
            </svg>
            <span className={`eyebrow ${isDark ? "!text-terracotta-400" : "!text-terracotta-600"}`}>
              What you&apos;ll miss
            </span>
          </div>
          <ul className="space-y-3">
            {tradeoffs.length === 0 ? (
              <li className={`text-[13.5px] italic ${isDark ? "text-[var(--bg)]/50" : "text-ink-400"}`}>
                Nothing significant for your requirements.
              </li>
            ) : (
              tradeoffs.map((t, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <span className={`mt-[8px] shrink-0 w-[5px] h-[5px] rounded-full ${isDark ? "bg-terracotta-400" : "bg-terracotta-500"}`} />
                  <span className={`text-[13.5px] leading-relaxed ${isDark ? "text-[var(--bg)]/85" : "text-ink-700"}`}>
                    {t}
                  </span>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>

      {/* ── Final Verdict strip ── */}
      {finalVerdict && (
        <div className={`mx-7 md:mx-10 mb-5 rounded-2xl px-5 py-4 flex items-start gap-3 ${
          isDark
            ? "bg-[var(--bg)]/[0.06] border border-[var(--bg)]/10"
            : "bg-ink-900/[0.03] border border-ink-900/8"
        }`}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className={`shrink-0 mt-[2px] ${isDark ? "text-[var(--bg)]/50" : "text-ink-400"}`}>
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div>
            <span className={`text-[10.5px] uppercase tracking-[0.14em] font-mono block mb-0.5 ${isDark ? "text-[var(--bg)]/40" : "text-ink-400"}`}>
              Final verdict
            </span>
            <span className={`text-[13.5px] leading-relaxed ${isDark ? "text-[var(--bg)]/85" : "text-ink-700"}`}>
              {finalVerdict}
            </span>
          </div>
        </div>
      )}

      {/* ── Footer: tags · deal CTA · compare ── */}
      <div className={`px-7 md:px-10 py-5 flex flex-wrap items-center justify-between gap-3 border-t ${
        isDark ? "border-[var(--bg)]/10" : "border-[var(--line)]"
      }`}>
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          <FitChip priceFit={priceFit} dark={isDark} />
          <Chip dark={isDark}>{car.bodyType}</Chip>
          <Chip dark={isDark}>{car.fuelTypes.join(" · ")}</Chip>
          <Chip dark={isDark}>{car.seating} seats</Chip>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Deal CTA */}
          <button
            type="button"
            className={`inline-flex items-center gap-1.5 text-[12.5px] font-medium px-3.5 py-1.5 rounded-full transition-all duration-200 ${
              isDark
                ? "bg-terracotta-500/20 text-terracotta-300 hover:bg-terracotta-500/30 border border-terracotta-500/25"
                : "bg-terracotta-500/10 text-terracotta-600 hover:bg-terracotta-500/20 border border-terracotta-500/20"
            }`}
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
            Get best deal in your city
          </button>

          {/* Compare toggle */}
          <button
            type="button"
            onClick={onCompareToggle}
            className={`text-[13px] font-medium transition-colors flex items-center gap-1.5 ${
              isDark
                ? "text-[var(--bg)]/60 hover:text-[var(--bg)]"
                : "text-ink-400 hover:text-ink-900"
            }`}
          >
            {inCompare ? (
              <>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                In comparison
              </>
            ) : (
              <>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                  <path d="M4 6h16M4 12h16M4 18h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                Add to compare
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

/* ── Sub-components ── */

function Stat({ label, value, dark }) {
  return (
    <div>
      <div className={`text-[10.5px] uppercase tracking-[0.14em] font-mono mb-1.5 ${
        dark ? "text-[var(--bg)]/40" : "text-ink-400"
      }`}>
        {label}
      </div>
      <div className={`font-display text-[21px] tracking-tightest leading-none ${
        dark ? "text-[var(--bg)]" : "text-ink-900"
      }`}>
        {value}
      </div>
    </div>
  );
}

function Chip({ children, dark }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium ${
      dark
        ? "bg-[var(--bg)]/10 text-[var(--bg)]/75 border border-[var(--bg)]/12"
        : "bg-cream-100 border border-cream-300 text-ink-600"
    }`}>
      {children}
    </span>
  );
}

function FitChip({ priceFit, dark }) {
  const map = {
    perfect: { label: "Perfect price fit", dot: "bg-sage-500" },
    good:    { label: "Good price fit",    dot: "bg-sage-400" },
    stretch: { label: "Budget stretch",    dot: "bg-terracotta-500" },
  };
  const conf = map[priceFit] || map.good;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-medium ${
      dark
        ? "bg-[var(--bg)]/10 text-[var(--bg)] border border-[var(--bg)]/12"
        : "bg-cream-100 border border-cream-300 text-ink-700"
    }`}>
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
          cx="42" cy="42" r={r} fill="none"
          stroke={dark ? "rgba(251,249,244,0.12)" : "var(--line)"}
          strokeWidth="4"
        />
        <circle
          cx="42" cy="42" r={r} fill="none"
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
        <span className={`font-display text-[22px] leading-none tracking-ultra-tight ${
          dark ? "text-[var(--bg)]" : "text-ink-900"
        }`}>
          {score}
        </span>
        <span className={`text-[9px] mt-0.5 uppercase tracking-[0.14em] font-mono ${
          dark ? "text-[var(--bg)]/45" : "text-ink-400"
        }`}>
          match
        </span>
      </div>
    </div>
  );
}

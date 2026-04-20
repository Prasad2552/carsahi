"use client";

export default function CompareTable({ items, onClose }) {
  if (!items || items.length === 0) return null;

  const rows = [
    { k: "priceMin", label: "Starting price", fmt: (v) => `₹${v}L` },
    { k: "priceMax", label: "Top variant", fmt: (v) => `₹${v}L` },
    { k: "mileage", label: "Mileage", fmt: (v) => `${v} km/l` },
    { k: "groundClearance", label: "Ground clearance", fmt: (v) => `${v} mm` },
    { k: "enginePower", label: "Max power", fmt: (v) => `${v} hp` },
    { k: "seating", label: "Seating", fmt: (v) => `${v} seats` },
    { k: "bootSpace", label: "Boot space", fmt: (v) => `${v} L` },
    { k: "safetyRating", label: "Safety rating", fmt: (v) => `${v} ★` },
    { k: "bodyType", label: "Body type", fmt: (v) => v },
    { k: "fuelTypes", label: "Fuel options", fmt: (v) => v.join(" · ") },
    { k: "transmissions", label: "Transmissions", fmt: (v) => v.join(" · ") },
  ];

  // figure out "best" for numeric rows (for highlighting)
  const bestKey = (k, higherIsBetter = true) => {
    const values = items.map((i) => i.car[k]);
    if (typeof values[0] !== "number") return -1;
    return higherIsBetter
      ? values.indexOf(Math.max(...values))
      : values.indexOf(Math.min(...values));
  };

  const bestMap = {
    priceMin: bestKey("priceMin", false),
    mileage: bestKey("mileage", true),
    groundClearance: bestKey("groundClearance", true),
    enginePower: bestKey("enginePower", true),
    bootSpace: bestKey("bootSpace", true),
    safetyRating: bestKey("safetyRating", true),
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start md:items-center justify-center p-4 md:p-8 bg-ink-900/40 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-[var(--bg)] rounded-[24px] border border-[var(--line)] shadow-2xl my-auto animate-fade-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 md:p-8 border-b border-[var(--line)]">
          <div>
            <div className="eyebrow mb-2">Side-by-side</div>
            <h3 className="font-display text-[28px] md:text-[32px] tracking-ultra-tight text-ink-900">
              Compare your shortlist
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-[var(--line)] flex items-center justify-center hover:bg-ink-900 hover:text-[var(--bg)] hover:border-ink-900 transition-all"
            aria-label="Close"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M6 6l12 12M6 18L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Header row */}
        <div className="overflow-x-auto">
          <div className="min-w-[700px]">
            <div
              className="grid border-b border-[var(--line)]"
              style={{ gridTemplateColumns: `180px repeat(${items.length}, 1fr)` }}
            >
              <div className="p-5" />
              {items.map((item) => (
                <div key={item.car.id} className="p-5 border-l border-[var(--line)]">
                  <div className="text-[12px] text-ink-500">{item.car.brand}</div>
                  <div className="font-display text-[22px] leading-tight tracking-tightest text-ink-900">
                    {item.car.name}
                  </div>
                  <div className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-terracotta-600">
                    <span className="w-1 h-1 rounded-full bg-terracotta-500" /> {item.score}% match
                  </div>
                </div>
              ))}
            </div>

            {/* Rows */}
            {rows.map((row, ri) => (
              <div
                key={row.k}
                className="grid hover:bg-[var(--bg-soft)]/60 transition-colors"
                style={{ gridTemplateColumns: `180px repeat(${items.length}, 1fr)` }}
              >
                <div className="p-4 md:p-5 text-[13px] text-ink-500 font-mono uppercase tracking-wider border-b border-[var(--line)]">
                  {row.label}
                </div>
                {items.map((item, idx) => {
                  const isBest = bestMap[row.k] === idx;
                  return (
                    <div
                      key={item.car.id}
                      className={`p-4 md:p-5 border-l border-b border-[var(--line)] font-display text-[17px] tracking-tightest ${
                        isBest ? "text-ink-900 bg-sage-400/10" : "text-ink-700"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {row.fmt(item.car[row.k])}
                        {isBest && (
                          <span className="text-[10px] font-mono uppercase tracking-wider text-sage-700 bg-sage-500/15 px-1.5 py-0.5 rounded-full">
                            best
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 md:p-8 border-t border-[var(--line)] text-[13px] text-ink-500 italic leading-relaxed">
          Highlighted cells mark the best value in each numeric row. "Best" is absolute —
          whether it's actually <em>right for you</em> depends on your priorities.
        </div>
      </div>
    </div>
  );
}

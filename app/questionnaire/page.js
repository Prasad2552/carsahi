"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import ProgressBar from "@/components/ProgressBar";
import OptionCard from "@/components/OptionCard";

const DEFAULT_INPUT = {
  budget: [8, 15],
  usage: null,
  roads: null,
  priorities: [],
  transmission: null,
  fuel: null,
  seating: null,
  bodyType: null,
};

export default function QuestionnairePage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [input, setInput] = useState(DEFAULT_INPUT);
  const [submitting, setSubmitting] = useState(false);

  // restore previous input (nice UX on refresh)
  useEffect(() => {
    try {
      const cached = localStorage.getItem("carsahi:lastInput");
      if (cached) {
        const parsed = JSON.parse(cached);
        setInput({ ...DEFAULT_INPUT, ...parsed });
      }
    } catch {}
  }, []);

  const total = STEPS.length;
  const s = STEPS[step];

  const canContinue = s.canContinue(input);

  const update = (patch) => setInput((prev) => ({ ...prev, ...patch }));

  const next = () => {
    if (step < total - 1) setStep(step + 1);
    else submit();
  };

  const back = () => {
    if (step > 0) setStep(step - 1);
  };

  const submit = async () => {
    setSubmitting(true);
    try {
      localStorage.setItem("carsahi:lastInput", JSON.stringify(input));
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const data = await res.json();
      localStorage.setItem("carsahi:lastResult", JSON.stringify(data));
      router.push("/results");
    } catch (err) {
      alert("Something went wrong. Please try again.");
      setSubmitting(false);
    }
  };

  if (submitting) return <Thinking />;

  return (
    <section className="min-h-[calc(100vh-68px)] flex flex-col">
      <div className="max-w-[780px] w-full mx-auto px-6 md:px-8 pt-10 md:pt-16 pb-24 flex-1 flex flex-col">
        <ProgressBar current={step} total={total} />

        <div key={step} className="mt-12 md:mt-16 animate-fade-up flex-1">
          <div className="eyebrow mb-5">{s.eyebrow}</div>
          <h1 className="display-md text-[40px] md:text-[56px] text-ink-900 leading-[0.98]">
            {s.title}
          </h1>
          {s.subtitle && (
            <p className="mt-5 text-[16px] md:text-[18px] text-ink-500 max-w-xl leading-relaxed">
              {s.subtitle}
            </p>
          )}

          <div className="mt-10 md:mt-12">{s.render({ input, update })}</div>
        </div>

        {/* Footer controls */}
        <div className="mt-14 pt-6 border-t border-[var(--line)] flex items-center justify-between gap-4">
          <button
            onClick={back}
            disabled={step === 0}
            className={`btn-secondary ${step === 0 ? "opacity-40 cursor-not-allowed" : ""}`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M19 12H5M11 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back
          </button>

          <div className="hidden sm:block text-[12px] text-ink-400 font-mono">
            Press <kbd className="mx-1 px-1.5 py-0.5 border border-[var(--line)] rounded">Enter</kbd>
          </div>

          <button
            onClick={next}
            disabled={!canContinue}
            className={`btn-primary ${!canContinue ? "opacity-40 cursor-not-allowed" : ""}`}
          >
            {step === total - 1 ? "See my matches" : "Continue"}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

/* ------------------- Steps definition ------------------- */
const STEPS = [
  {
    eyebrow: "Step 1 — Budget",
    title: "What's your on-road budget?",
    subtitle:
      "Honest is best. This is the total amount you're ready to spend — including road tax and insurance.",
    canContinue: (i) =>
      Array.isArray(i.budget) && i.budget[0] >= 3 && i.budget[1] > i.budget[0],
    render: ({ input, update }) => <BudgetSlider input={input} update={update} />,
  },
  {
    eyebrow: "Step 2 — Where you drive",
    title: "Where will you drive most?",
    canContinue: (i) => !!i.usage,
    render: ({ input, update }) => (
      <div className="grid sm:grid-cols-3 gap-3">
        {[
          { v: "city", t: "Mostly city", s: "Daily commute, traffic, tight parking.", icon: IconCity },
          { v: "highway", t: "Mostly highway", s: "Long distances, expressways, road trips.", icon: IconRoad },
          { v: "mixed", t: "A mix of both", s: "Weekday city, weekend getaways.", icon: IconMixed },
        ].map((o) => (
          <OptionCard
            key={o.v}
            selected={input.usage === o.v}
            onClick={() => update({ usage: o.v })}
            title={o.t}
            subtitle={o.s}
            icon={<o.icon />}
          />
        ))}
      </div>
    ),
  },
  {
    eyebrow: "Step 3 — Road reality",
    title: "How are your roads?",
    subtitle: "Be honest. Broken roads and tall speed-breakers change the right answer.",
    canContinue: (i) => !!i.roads,
    render: ({ input, update }) => (
      <div className="grid sm:grid-cols-3 gap-3">
        {[
          { v: "smooth", t: "Mostly smooth", s: "Well-paved, few broken stretches.", icon: IconSmooth },
          { v: "mixed", t: "A mix", s: "Okay roads with patchy potholes.", icon: IconWavy },
          { v: "bad", t: "Rough & broken", s: "Potholes, tall breakers, village roads.", icon: IconRough },
        ].map((o) => (
          <OptionCard
            key={o.v}
            selected={input.roads === o.v}
            onClick={() => update({ roads: o.v })}
            title={o.t}
            subtitle={o.s}
            icon={<o.icon />}
          />
        ))}
      </div>
    ),
  },
  {
    eyebrow: "Step 4 — What matters most",
    title: "Pick up to three priorities.",
    subtitle: "No right or wrong. Just what you care about — we'll weight the scoring accordingly.",
    canContinue: (i) => i.priorities.length > 0,
    render: ({ input, update }) => {
      const toggle = (v) => {
        const has = input.priorities.includes(v);
        if (has) update({ priorities: input.priorities.filter((p) => p !== v) });
        else if (input.priorities.length < 3) update({ priorities: [...input.priorities, v] });
      };
      const options = [
        { v: "mileage", t: "Fuel efficiency", s: "Low running cost matters most." },
        { v: "safety", t: "Safety", s: "Crash rating, airbags, ADAS." },
        { v: "comfort", t: "Comfort", s: "Ride quality, cabin quiet, long drives." },
        { v: "features", t: "Features & tech", s: "Sunroof, big screens, ventilated seats." },
        { v: "performance", t: "Performance", s: "Power, quick overtakes, driving fun." },
      ];
      return (
        <div className="grid sm:grid-cols-2 gap-3">
          {options.map((o) => (
            <OptionCard
              key={o.v}
              selected={input.priorities.includes(o.v)}
              onClick={() => toggle(o.v)}
              title={o.t}
              subtitle={o.s}
            />
          ))}
          <div className="sm:col-span-2 text-right text-[12px] text-ink-400 font-mono">
            {input.priorities.length}/3 selected
          </div>
        </div>
      );
    },
  },
  {
    eyebrow: "Step 5 — Transmission",
    title: "Manual or automatic?",
    canContinue: (i) => !!i.transmission,
    render: ({ input, update }) => (
      <div className="grid sm:grid-cols-3 gap-3">
        {[
          { v: "manual", t: "Manual", s: "More control, lower cost, more efficient." },
          { v: "automatic", t: "Automatic", s: "Effortless in city traffic." },
          { v: "any", t: "Either works", s: "I'm flexible — show me everything." },
        ].map((o) => (
          <OptionCard
            key={o.v}
            selected={input.transmission === o.v}
            onClick={() => update({ transmission: o.v })}
            title={o.t}
            subtitle={o.s}
          />
        ))}
      </div>
    ),
  },
  {
    eyebrow: "Step 6 — Fuel type",
    title: "Any fuel type preference?",
    canContinue: (i) => !!i.fuel,
    render: ({ input, update }) => (
      <div className="grid sm:grid-cols-3 gap-3">
        {[
          { v: "petrol", t: "Petrol", s: "Standard, widely available." },
          { v: "diesel", t: "Diesel", s: "Better for long-distance drivers." },
          { v: "cng", t: "CNG", s: "Cheapest running cost." },
          { v: "hybrid", t: "Hybrid", s: "Petrol + battery — excellent mileage." },
          { v: "electric", t: "Electric", s: "Zero fuel cost, instant torque." },
          { v: "any", t: "No preference", s: "Show me the best fit, any fuel." },
        ].map((o) => (
          <OptionCard
            key={o.v}
            selected={input.fuel === o.v}
            onClick={() => update({ fuel: o.v })}
            title={o.t}
            subtitle={o.s}
          />
        ))}
      </div>
    ),
  },
  {
    eyebrow: "Step 7 — Seating",
    title: "How many seats do you need?",
    canContinue: (i) => !!i.seating,
    render: ({ input, update }) => (
      <div className="grid sm:grid-cols-3 gap-3">
        {[
          { v: 5, t: "5 seats", s: "Standard — fits most Indian families." },
          { v: 7, t: "7 seats", s: "Joint family, road trips, carpools." },
          { v: "any", t: "Either", s: "I'm open to both." },
        ].map((o) => (
          <OptionCard
            key={String(o.v)}
            selected={input.seating === o.v}
            onClick={() => update({ seating: o.v })}
            title={o.t}
            subtitle={o.s}
          />
        ))}
      </div>
    ),
  },
  {
    eyebrow: "Step 8 — Body type",
    title: "Any body style preference?",
    subtitle: "Skip to 'No preference' if you're open to surprise.",
    canContinue: (i) => !!i.bodyType,
    render: ({ input, update }) => (
      <div className="grid sm:grid-cols-3 gap-3">
        {[
          { v: "hatchback", t: "Hatchback", s: "Compact, efficient, easy to park." },
          { v: "sedan", t: "Sedan", s: "Spacious rear, large boot, comfort." },
          { v: "suv", t: "SUV", s: "High stance, road presence, ground clearance." },
          { v: "mpv", t: "MPV / 7-seater", s: "Maximum cabin space for families." },
          { v: "any", t: "No preference", s: "Pick whatever fits me best." },
        ].map((o) => (
          <OptionCard
            key={o.v}
            selected={input.bodyType === o.v}
            onClick={() => update({ bodyType: o.v })}
            title={o.t}
            subtitle={o.s}
          />
        ))}
      </div>
    ),
  },
  {
    eyebrow: "Step 9 — Last step",
    title: "Ready to see your matches?",
    subtitle: "We'll score all 67 cars against your inputs and return the three best fits — with honest trade-offs.",
    canContinue: () => true,
    render: ({ input }) => <Summary input={input} />,
  },
];

/* ------------------- Small sub-components ------------------- */

function BudgetSlider({ input, update }) {
  const [min, max] = input.budget;
  return (
    <div className="max-w-md">
      <div className="flex items-baseline gap-2 mb-8">
        <span className="font-display text-[64px] md:text-[80px] font-medium tracking-ultra-tight leading-none">
          ₹{min}–{max}
        </span>
        <span className="font-display text-[20px] text-ink-500 italic">lakhs</span>
      </div>

      <div className="space-y-6">
        <div>
          <label className="eyebrow">Minimum — ₹{min}L</label>
          <input
            type="range"
            min="3"
            max="30"
            step="0.5"
            value={min}
            onChange={(e) => {
              const v = Number(e.target.value);
              update({ budget: [v, Math.max(max, v + 1)] });
            }}
            className="mt-2"
          />
        </div>
        <div>
          <label className="eyebrow">Maximum — ₹{max}L</label>
          <input
            type="range"
            min="4"
            max="30"
            step="0.5"
            value={max}
            onChange={(e) => {
              const v = Number(e.target.value);
              update({ budget: [Math.min(min, v - 1), v] });
            }}
            className="mt-2"
          />
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {[
          [4, 8, "Tight"],
          [8, 12, "Mid"],
          [12, 18, "Upper"],
          [18, 28, "Premium"],
        ].map(([a, b, l]) => (
          <button
            key={l}
            onClick={() => update({ budget: [a, b] })}
            className="chip hover:border-ink-900 hover:text-ink-900 transition-colors cursor-pointer"
          >
            {l} <span className="text-ink-400">· ₹{a}–{b}L</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Summary({ input }) {
  const rows = [
    ["Budget", `₹${input.budget[0]}–${input.budget[1]} lakhs`],
    ["Usage", cap(input.usage)],
    ["Roads", cap(input.roads)],
    ["Priorities", (input.priorities || []).map(cap).join(", ")],
    ["Transmission", cap(input.transmission)],
    ["Fuel", cap(input.fuel)],
    ["Seats", input.seating === "any" ? "Either" : `${input.seating} seats`],
    ["Body type", cap(input.bodyType)],
  ];

  return (
    <div className="rounded-2xl border border-[var(--line)] bg-white/60 divide-y divide-[var(--line)]">
      {rows.map(([k, v]) => (
        <div key={k} className="flex items-baseline justify-between gap-4 px-5 py-3.5">
          <span className="eyebrow">{k}</span>
          <span className="text-[15px] text-ink-900 text-right">{v || "—"}</span>
        </div>
      ))}
    </div>
  );
}

const cap = (s) => (typeof s === "string" ? s.charAt(0).toUpperCase() + s.slice(1) : s);

/* ------------------- Thinking loader ------------------- */

function Thinking() {
  const lines = [
    "Scanning 67 cars across the Indian market…",
    "Weighing budget, usage, road conditions, priorities…",
    "Penalising mismatches. Rewarding genuine fit…",
    "Drafting honest trade-offs for your top 3…",
  ];
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % lines.length), 1400);
    return () => clearInterval(id);
    // eslint-disable-next-line
  }, []);
  return (
    <section className="min-h-[calc(100vh-68px)] flex items-center justify-center px-6">
      <div className="max-w-xl text-center">
        <div className="mb-10 inline-flex items-center justify-center">
          <span className="thinking-dot" />
          <span className="thinking-dot" />
          <span className="thinking-dot" />
        </div>
        <div className="eyebrow mb-5">CarSahi is thinking</div>
        <h2 className="display-lg text-[36px] md:text-[48px] text-ink-900 leading-tight">
          Narrowing 67 cars<br />
          <span className="italic text-terracotta-500">down to three.</span>
        </h2>
        <p key={i} className="mt-8 text-[15px] text-ink-500 animate-fade-in">
          {lines[i]}
        </p>
      </div>
    </section>
  );
}

/* ------------------- Icons ------------------- */

const Icon = ({ children }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" strokeWidth="1.6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

const IconCity = () => (
  <Icon>
    <rect x="3" y="9" width="7" height="12" />
    <rect x="14" y="5" width="7" height="16" />
    <path d="M5 13h3M5 16h3M16 9h3M16 13h3M16 16h3" />
  </Icon>
);
const IconRoad = () => (
  <Icon>
    <path d="M4 20l3-16h10l3 16" />
    <path d="M12 4v3M12 10v3M12 16v3" />
  </Icon>
);
const IconMixed = () => (
  <Icon>
    <path d="M3 12c3 0 3-4 6-4s3 4 6 4 3-4 6-4" />
    <path d="M3 18c3 0 3-4 6-4s3 4 6 4 3-4 6-4" />
  </Icon>
);
const IconSmooth = () => (
  <Icon>
    <path d="M3 14h18" />
    <path d="M3 10h18" strokeOpacity="0.4" />
  </Icon>
);
const IconWavy = () => (
  <Icon>
    <path d="M3 14c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 2-2" />
  </Icon>
);
const IconRough = () => (
  <Icon>
    <path d="M3 16l3-4 3 2 3-6 3 5 3-3 3 4" />
  </Icon>
);

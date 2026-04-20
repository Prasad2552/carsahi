import Link from "next/link";

export default function AboutPage() {
  return (
    <section>
      {/* Hero */}
      <div className="max-w-[1240px] mx-auto px-6 md:px-10 pt-20 md:pt-28 pb-16">
        <div className="max-w-[920px]">
          <div className="eyebrow mb-5">About CarSahi</div>
          <h1 className="display-xl text-[clamp(44px,8.5vw,112px)] text-ink-900">
            Advice<br />
            <span className="italic text-terracotta-500">before inventory.</span>
          </h1>
          <p className="mt-10 text-[19px] md:text-[22px] text-ink-600 leading-[1.55] max-w-[680px]">
            Every other car website sells attention. Dealerships sell what's in stock.
            Reviewers sell opinions. CarSahi was built to do something nobody else does:
            tell you what you should buy — and equally important — what you'll miss.
          </p>
        </div>
      </div>

      {/* The philosophy */}
      <div className="border-y border-[var(--line)] bg-[var(--bg-soft)]">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10 py-24 md:py-32">
          <div className="grid md:grid-cols-12 gap-10">
            <div className="md:col-span-4">
              <div className="eyebrow mb-5">The philosophy</div>
              <h2 className="display-lg text-[40px] md:text-[56px] text-ink-900 leading-[0.95]">
                Three rules<br />
                <span className="italic text-ink-500">we never break.</span>
              </h2>
            </div>

            <div className="md:col-span-7 md:col-start-6 stagger">
              <Rule
                num="01"
                title="Always show the trade-offs."
                body="Every car involves compromise. A good advisor says so out loud. If we recommend a car, we also tell you exactly where it falls short — for you."
              />
              <Rule
                num="02"
                title="Three, not thirty."
                body="A choice between thirty cars is overwhelming. Three cars, each with a clear rationale, is a decision you can actually make. We do the narrowing so you can do the choosing."
              />
              <Rule
                num="03"
                title="India, not the global internet."
                body="Most car advice ignores monsoons, broken roads, fuel prices, insurance norms and service networks. Our scoring is tuned for the country you actually drive in."
              />
            </div>
          </div>
        </div>
      </div>

      {/* How the engine works */}
      <div className="max-w-[1240px] mx-auto px-6 md:px-10 py-24 md:py-32">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="eyebrow mb-5">The engine</div>
            <h2 className="display-lg text-[40px] md:text-[56px] text-ink-900 leading-[0.95]">
              Weighted scoring,<br />
              <span className="italic text-terracotta-500">not blind filters.</span>
            </h2>
            <p className="mt-6 text-ink-600 text-[15px] leading-relaxed max-w-md">
              Most comparison sites use hard filters — tick a box, cars disappear.
              That produces zero-result pages and mediocre matches. We use weighted
              scoring instead: every car gets a score on every dimension, and the
              weights reflect how much that dimension actually matters.
            </p>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <div className="rounded-2xl border border-[var(--line)] bg-white/50 divide-y divide-[var(--line)]">
              <EngineRow w="30%" t="Budget" d="Deep overlap beats near-miss. We penalise stretches, but don't hard-filter." />
              <EngineRow w="22%" t="Your priorities" d="Mileage, performance, comfort, features, safety — weighted by what you picked." />
              <EngineRow w="12%" t="Road conditions" d="Ground clearance, suspension tuning, body type — matched to your reality." />
              <EngineRow w="10%" t="Usage pattern" d="City versus highway versus mixed changes which cars shine." />
              <EngineRow w="10%" t="Transmission" d="Real automatics rank above AMTs when you ask for auto." />
              <EngineRow w="8%" t="Fuel type" d="Petrol, diesel, CNG, hybrid — hard-filtered only if you're strict." />
              <EngineRow w="8%" t="Seating + body" d="Need 7 seats? Want an SUV? These are blockers only if you say so." />
            </div>
          </div>
        </div>
      </div>

      {/* The dataset */}
      <div className="border-t border-[var(--line)]">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10 py-24 md:py-32">
          <div className="grid md:grid-cols-12 gap-10 items-end">
            <div className="md:col-span-6">
              <div className="eyebrow mb-5">The dataset</div>
              <h2 className="display-lg text-[40px] md:text-[56px] text-ink-900 leading-[0.95]">
                Curated, not<br />
                <span className="italic text-terracotta-500">crawled.</span>
              </h2>
              <p className="mt-6 text-ink-600 text-[15px] leading-relaxed max-w-md">
                We cover 25 cars — the ones Indian buyers actually shortlist. Adding
                every obscure variant would dilute the answer. Our job is to exclude,
                honestly, so your decision gets easier.
              </p>
            </div>

            <div className="md:col-span-5 md:col-start-8">
              <div className="grid grid-cols-3 gap-6">
                <BigStat n="25" l="Cars scored" />
                <BigStat n="9" l="Questions asked" />
                <BigStat n="3" l="Answers given" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="max-w-[1240px] mx-auto px-6 md:px-10 pb-28">
        <div className="rounded-[28px] border border-[var(--line)] bg-[var(--bg-soft)] p-10 md:p-20 text-center">
          <div className="eyebrow mb-4">Enough reading</div>
          <h2 className="display-lg text-[40px] md:text-[64px] text-ink-900 leading-[0.95]">
            Your right car<br />
            <span className="italic text-terracotta-500">is 90 seconds away.</span>
          </h2>
          <Link href="/questionnaire" className="btn-primary mt-10 inline-flex">
            Start the questionnaire
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

function Rule({ num, title, body }) {
  return (
    <div className="py-7 border-b border-[var(--line)] last:border-b-0">
      <div className="flex items-baseline gap-5">
        <span className="font-mono text-[12px] text-ink-400 shrink-0">{num}</span>
        <div>
          <h3 className="font-display text-[26px] md:text-[28px] text-ink-900 tracking-tightest leading-snug">
            {title}
          </h3>
          <p className="mt-3 text-[15px] text-ink-600 leading-relaxed">{body}</p>
        </div>
      </div>
    </div>
  );
}

function EngineRow({ w, t, d }) {
  return (
    <div className="p-5">
      <div className="flex items-baseline justify-between gap-4 mb-1">
        <span className="font-display text-[20px] tracking-tightest text-ink-900">{t}</span>
        <span className="font-mono text-[12px] text-terracotta-600">{w}</span>
      </div>
      <p className="text-[13px] text-ink-500 leading-relaxed">{d}</p>
    </div>
  );
}

function BigStat({ n, l }) {
  return (
    <div>
      <div className="font-display text-[56px] md:text-[72px] font-medium tracking-ultra-tight leading-none text-ink-900">
        {n}
      </div>
      <div className="mt-2 eyebrow">{l}</div>
    </div>
  );
}

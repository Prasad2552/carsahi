import Link from "next/link";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <TrustStrip />
      <ProblemSection />
      <HowItWorks />
      <WhyTrustSection />
      <FinalCTA />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10 pt-20 md:pt-28 pb-24 md:pb-32">
        <div className="max-w-[1000px]">
          <div className="flex items-center gap-2 mb-10 animate-fade-in">
            <span className="h-[7px] w-[7px] rounded-full bg-terracotta-500 animate-pulse-soft" />
            <span className="eyebrow">Built for Indian roads, budgets &amp; drivers</span>
          </div>

          <h1 className="display-xl text-[clamp(40px,8vw,108px)] text-ink-900">
            Stop wasting money<br />
            <span className="italic text-terracotta-500">on the wrong car.</span>
          </h1>

          <p className="mt-8 md:mt-10 text-[18px] md:text-[21px] text-ink-600 leading-[1.55] max-w-[640px]">
            CarSahi cuts through 67 car models and hundreds of reviews. Answer nine honest
            questions — get three confident recommendations, with the trade-offs
            nobody else bothers to mention.
          </p>

          <div className="mt-10 md:mt-12 flex flex-wrap items-center gap-4">
            <Link href="/questionnaire" className="btn-primary text-base !py-4 !px-8">
              Find My Perfect Car
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link href="/about" className="btn-secondary text-base !py-4 !px-7">
              How it works
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="text-[13px] text-ink-500">⏱ Under 90 seconds</span>
            <span className="h-1 w-1 rounded-full bg-ink-300 hidden sm:block" />
            <span className="text-[13px] text-ink-500">🚗 67 cars, narrowed to 3</span>
            <span className="h-1 w-1 rounded-full bg-ink-300 hidden sm:block" />
            <span className="text-[13px] text-ink-500">⚡ EVs included</span>
            <span className="h-1 w-1 rounded-full bg-ink-300 hidden sm:block" />
            <span className="text-[13px] text-ink-500">🚫 Zero ads, zero bias</span>
          </div>
        </div>

        {/* Blueprint watermark */}
        <div className="absolute right-[-120px] top-[60px] pointer-events-none hidden lg:block">
          <BlueprintCar />
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = [
    "Maruti Suzuki", "Hyundai", "Tata", "Mahindra", "Kia",
    "Toyota", "Honda", "Skoda", "Volkswagen", "MG",
    "Renault", "Nissan", "Jeep", "Citroen", "BYD",
    "Maruti Suzuki", "Hyundai", "Tata", "Mahindra", "Kia",
    "Toyota", "Honda", "Skoda", "Volkswagen", "MG",
    "Renault", "Nissan", "Jeep", "Citroen", "BYD",
  ];
  return (
    <div className="border-y border-[var(--line)] py-5 bg-[var(--bg-soft)] overflow-hidden">
      <div className="flex">
        <div className="ticker-track flex shrink-0 gap-14 pr-14 whitespace-nowrap">
          {items.map((b, i) => (
            <span key={i} className="font-display text-[22px] md:text-[26px] italic text-ink-500/70">
              {b} <span className="mx-6 text-terracotta-500 not-italic">✦</span>
            </span>
          ))}
        </div>
        <div className="ticker-track flex shrink-0 gap-14 pr-14 whitespace-nowrap" aria-hidden>
          {items.map((b, i) => (
            <span key={`b-${i}`} className="font-display text-[22px] md:text-[26px] italic text-ink-500/70">
              {b} <span className="mx-6 text-terracotta-500 not-italic">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function TrustStrip() {
  const items = [
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
      title: "Built for Indian roads",
      body: "Potholes, monsoons, speed-breakers — all factored in.",
    },
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M4.93 4.93l14.14 14.14" />
        </svg>
      ),
      title: "No ads, no bias",
      body: "No car brand pays to rank higher. Period.",
    },
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ),
      title: "Only top 3 best fits",
      body: "Not a directory. Three picks — with honest trade-offs.",
    },
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      ),
      title: "EVs included",
      body: "16 electric vehicles across all budgets and segments.",
    },
  ];

  return (
    <section className="py-14 md:py-20">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {items.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[var(--line)] bg-white/60 p-5 md:p-6 flex flex-col gap-3"
            >
              <span className="text-terracotta-500">{item.icon}</span>
              <div>
                <div className="font-display text-[17px] md:text-[19px] tracking-tightest text-ink-900 leading-snug">
                  {item.title}
                </div>
                <p className="mt-1.5 text-[13px] text-ink-500 leading-relaxed">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProblemSection() {
  return (
    <section className="py-24 md:py-32 border-t border-[var(--line)]">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-8 md:gap-16 items-start">
          <div className="md:col-span-5">
            <div className="eyebrow mb-5">The problem</div>
            <h2 className="display-lg text-[40px] md:text-[60px] text-ink-900">
              Too many cars.<br />
              <span className="italic text-ink-500">Too little clarity.</span>
            </h2>
          </div>

          <div className="md:col-span-6 md:col-start-7 stagger">
            <ProblemItem num="01" text="YouTubers telling you completely different things about the same car." />
            <ProblemItem num="02" text="Showrooms pushing whatever they have in stock — not what you need." />
            <ProblemItem num="03" text="Spec sheets that list 200 features but don't say which five matter." />
            <ProblemItem num="04" text="Friends giving advice based on the car they happen to own." />
          </div>
        </div>
      </div>
    </section>
  );
}

function ProblemItem({ num, text }) {
  return (
    <div className="py-6 border-b border-[var(--line)] flex gap-6 items-baseline">
      <span className="font-mono text-[13px] text-ink-400 shrink-0">{num}</span>
      <p className="text-[19px] md:text-[21px] text-ink-800 leading-snug">{text}</p>
    </div>
  );
}

function HowItWorks() {
  const steps = [
    {
      n: "01",
      title: "Tell us your reality",
      body: "Budget, where you'll drive, road quality, who's in the car. Nine questions, honestly answered.",
    },
    {
      n: "02",
      title: "Our engine thinks",
      body: "A weighted model evaluates 67 cars against your specific situation — not a generic 'best-of' list.",
    },
    {
      n: "03",
      title: "Three honest answers",
      body: "You get three recommendations, each with the reasoning and the trade-offs. Then you decide.",
    },
  ];
  return (
    <section className="py-24 md:py-32 bg-[var(--bg-soft)] border-y border-[var(--line)]">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-16">
          <div>
            <div className="eyebrow mb-4">How CarSahi works</div>
            <h2 className="display-lg text-[40px] md:text-[60px] text-ink-900">
              An advisor,<br />
              <span className="italic text-terracotta-500">not a directory.</span>
            </h2>
          </div>
          <Link href="/questionnaire" className="btn-primary hidden md:inline-flex">
            Start now
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {steps.map((s) => (
            <div key={s.n} className="card card-hover p-8 md:p-10">
              <div className="flex items-center justify-between mb-12">
                <span className="font-mono text-[13px] text-ink-400">{s.n}</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-terracotta-500">
                  <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </div>
              <h3 className="font-display text-[26px] md:text-[30px] tracking-tightest leading-tight text-ink-900">
                {s.title}
              </h3>
              <p className="mt-3 text-[14.5px] text-ink-600 leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyTrustSection() {
  const pillars = [
    {
      label: "No ads, no sponsorships",
      body: "No car pays to rank higher. Every recommendation is earned by fit, not dealership deals.",
    },
    {
      label: "Trade-offs, first",
      body: "We list what you'll miss, not just what's good. An honest advisor tells you both.",
    },
    {
      label: "Tuned for India",
      body: "Potholes, speed-breakers, monsoon, tight gullies, fuel costs — all baked into the scoring.",
    },
  ];

  return (
    <section className="py-28 md:py-36">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <div className="max-w-3xl">
          <div className="eyebrow mb-5">Why trust us</div>
          <h2 className="display-lg text-[40px] md:text-[68px] text-ink-900 leading-[0.95]">
            Advice is only useful<br />
            when it&apos;s <span className="italic text-terracotta-500">honest.</span>
          </h2>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-10 md:gap-14">
          {pillars.map((p) => (
            <div key={p.label} className="border-t-2 border-ink-900 pt-6">
              <div className="font-display text-[21px] md:text-[23px] text-ink-900 mb-3 tracking-tightest">
                {p.label}
              </div>
              <p className="text-[14.5px] text-ink-600 leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <div className="relative rounded-[36px] bg-ink-900 text-[var(--bg)] p-10 md:p-20 overflow-hidden">
          <div className="absolute -top-32 -right-24 w-[420px] h-[420px] rounded-full bg-terracotta-500/25 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[260px] h-[260px] rounded-full bg-sage-500/15 blur-3xl pointer-events-none" />

          <div className="relative max-w-2xl">
            <div className="eyebrow !text-[var(--bg)]/45 mb-5">Ready when you are</div>
            <h2 className="display-lg text-[40px] md:text-[68px] leading-[0.95]">
              Nine questions.<br />
              Three answers.<br />
              <span className="italic text-terracotta-400">Zero noise.</span>
            </h2>
            <p className="mt-8 text-[17px] text-[var(--bg)]/65 leading-relaxed max-w-lg">
              Whether you want a budget hatchback, a family SUV, or India&apos;s best EV — there&apos;s a right answer for you. Let&apos;s find it in under 90 seconds.
            </p>
            <Link
              href="/questionnaire"
              className="mt-10 inline-flex items-center gap-2 bg-[var(--bg)] text-ink-900 rounded-full px-8 py-4 font-medium text-base hover:bg-terracotta-400 hover:text-[var(--bg)] transition-all duration-300"
            >
              Find My Perfect Car
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function BlueprintCar() {
  return (
    <svg width="680" height="440" viewBox="0 0 680 440" fill="none" className="opacity-[0.09]">
      <g stroke="#0F0E0C" strokeWidth="1.2">
        <path d="M60 280 L110 180 Q130 150 160 148 L520 148 Q555 150 580 180 L620 280" strokeLinecap="round" />
        <path d="M60 280 L620 280" />
        <path d="M95 280 L95 320" />
        <path d="M585 280 L585 320" />
        <circle cx="160" cy="300" r="48" />
        <circle cx="160" cy="300" r="24" />
        <circle cx="520" cy="300" r="48" />
        <circle cx="520" cy="300" r="24" />
        <path d="M200 148 L200 280" strokeDasharray="3 4" />
        <path d="M480 148 L480 280" strokeDasharray="3 4" />
        <path d="M340 148 L340 280" strokeDasharray="3 4" />
        <path d="M220 180 L460 180" />
        <text x="345" y="100" fontFamily="Fraunces" fontSize="14" fill="#0F0E0C" textAnchor="middle" fontStyle="italic">the right one</text>
        <path d="M340 110 L340 140" strokeDasharray="2 3" />
      </g>
      <g fill="#0F0E0C" opacity="0.6">
        <circle cx="50" cy="280" r="2" />
        <circle cx="630" cy="280" r="2" />
      </g>
    </svg>
  );
}

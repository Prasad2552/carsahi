# CarSahi

**The right car, answered.**

CarSahi is an intelligent car-recommendation platform for the Indian market. Instead of listing hundreds of cars and asking you to compare them, it asks nine honest questions and returns three confident picks — with reasoning and the trade-offs nobody else mentions.

It is _not_ a marketplace, a listing site, or a price aggregator. It is a decision-making system.

---

## Table of contents

- [What it does](#what-it-does)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Local setup](#local-setup)
- [How the engine works](#how-the-engine-works)
- [Extending the dataset](#extending-the-dataset)
- [Deploying to Vercel](#deploying-to-vercel)
- [Design philosophy](#design-philosophy)

---

## What it does

1. **Landing page** — sells the idea in under 15 seconds.
2. **9-step questionnaire** — budget (range slider), driving usage, road quality, top-3 priorities, transmission, fuel, seating, body type, review.
3. **Recommendation engine** — weighted multi-factor scoring of 25 real cars.
4. **Results page** — three ranked cards, each with reasons, trade-offs, specs, a match score, compare-modal, and share.
5. **About page** — philosophy, engine weights, dataset rationale.

---

## Tech stack

| Layer | Choice |
|---|---|
| Framework | **Next.js 14** (App Router) |
| Language | JavaScript (JSX) |
| Styling | **Tailwind CSS** with a custom editorial palette |
| Typography | Fraunces (display) + Geist (body) — via Google Fonts |
| Backend | Next.js API routes (`/api/recommend`) |
| Data | Local structured dataset (`data/cars.js`) |
| State | React hooks + `localStorage` for persistence |
| Deploy | Vercel-ready (zero config) |

No third-party UI libraries. No heavy dependencies.

---

## Project structure

```
carsahi/
├── app/
│   ├── layout.js              # Root layout, fonts, nav + footer
│   ├── page.js                # Landing page
│   ├── globals.css            # Design tokens, typography, components
│   ├── questionnaire/
│   │   └── page.js            # 9-step guided flow
│   ├── results/
│   │   └── page.js            # Ranked recommendations + compare
│   ├── about/
│   │   └── page.js            # Philosophy + methodology
│   └── api/
│       └── recommend/
│           └── route.js       # POST endpoint → top 3
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── ProgressBar.jsx
│   ├── OptionCard.jsx
│   ├── CarCard.jsx
│   └── CompareTable.jsx
├── data/
│   └── cars.js                # 25 Indian-market cars
├── utils/
│   └── recommendationEngine.js # Weighted scoring + reasoning
├── public/
├── package.json
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
├── jsconfig.json
└── README.md
```

---

## Local setup

### Prerequisites

- **Node.js 18.17+** (LTS recommended)
- **npm**, **yarn**, or **pnpm**

### 1. Install dependencies

```bash
cd carsahi
npm install
```

### 2. Run the dev server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

The app uses Fraunces and Geist from Google Fonts, so you need an internet connection on first load (fonts are then cached).

### 3. Build for production

```bash
npm run build
npm start
```

`npm start` serves the production build on port 3000.

### 4. Lint

```bash
npm run lint
```

### Environment variables

There are **no required environment variables**. All data is local.

---

## How the engine works

The recommendation engine lives in `utils/recommendationEngine.js`. It is a rule-based, weighted multi-factor scorer designed to mimic how an experienced advisor thinks.

### Weights

| Factor | Weight |
|---|---|
| Budget fit | 30% |
| Your priorities | 22% |
| Road conditions | 12% |
| Driving usage | 10% |
| Transmission | 10% |
| Fuel type | 8% |
| Seating | 4% |
| Body type | 4% |

### Hard filters

These will knock a car out entirely, even if its weighted score is high:

- Fuel type you explicitly required is not offered.
- Seating count you explicitly required cannot be met.
- Body type you explicitly required is not this car.

### Budget scoring (soft)

We don't binary-filter on budget. Instead:

- If any of the car's variants overlap your budget → 75–100% score (deeper overlap = higher).
- If the car starts slightly over your ceiling (≤ ₹1L) → 70%.
- Further over → scaled down to 5%.
- Below your floor → slight penalty (you can afford top variants).

### Priority scoring

Each selected priority is scored against car properties:

- **Mileage** → km/l thresholds (22+, 18+, 15+).
- **Performance** → horsepower thresholds (150+, 115+, 90+).
- **Comfort** → composite of `comfort` tag, seating, and boot space.
- **Features** → `features` tag or high-price-band signal.
- **Safety** → Global NCAP star rating.

Final priority score is the average across what the user selected.

### Reasoning & trade-offs

After ranking, each top-3 result gets:

- **Up to 5 reasons** — built dynamically from the car's strongest matching dimensions plus a signature strength line.
- **Up to 4 trade-offs** — built from genuine mismatches (budget stretch, low clearance, missing features, modest safety, etc.) plus an authentic weakness line.

This is what makes CarSahi feel like an advisor, not a filter.

---

## Extending the dataset

`data/cars.js` is the single source of truth. Each car object follows this schema:

```js
{
  id: "unique-slug",
  brand: "Brand Name",
  name: "Model Name",
  priceMin: 8.5,              // INR Lakhs, base variant on-road
  priceMax: 14.5,             // INR Lakhs, top variant on-road
  mileage: 19.8,              // km/l, real-world ideal
  groundClearance: 198,       // mm
  fuelTypes: ["Petrol", "CNG"],
  transmissions: ["Manual", "Automatic"],
  bodyType: "Compact SUV",
  seating: 5,
  bootSpace: 328,             // litres
  enginePower: 101,           // bhp
  safetyRating: 4,            // Global NCAP stars, 0–5
  strengths: ["...", "..."],  // punchy single-line strengths
  weaknesses: ["...", "..."], // punchy single-line weaknesses
  tags: ["city", "mixed", "family", "suv"],  // for matching
  summary: "One-line advisor-style summary."
}
```

Supported tags (used by the engine): `city`, `highway`, `mixed`, `bad-roads`, `budget`, `premium`, `mileage`, `performance`, `comfort`, `features`, `safety`, `family`, `7-seater`, `mpv`, `suv`, `sedan`, `small`, `first-car`, `elders`, `reliable`, `hybrid`, `offroad`, `easy-parking`.

Add a new car by appending it to the array — no other code changes needed.

---

## Deploying to Vercel

CarSahi is deployment-ready for Vercel with zero configuration.

### Option A — Git (recommended)

1. Push this folder to a GitHub, GitLab, or Bitbucket repository.
2. Go to [vercel.com/new](https://vercel.com/new).
3. Import the repository.
4. Vercel auto-detects Next.js. Click **Deploy**.
5. Your site is live in under 60 seconds.

No env vars. No build-command overrides. No output directory changes.

### Option B — Vercel CLI

```bash
npm i -g vercel
vercel
```

Follow the prompts. Press Enter on everything — defaults are correct.

### Custom domain

In the Vercel dashboard → Project → Settings → Domains, add your domain and follow the DNS instructions.

---

## Design philosophy

Most car websites look like spreadsheets. CarSahi is intentionally editorial:

- **Typography first.** Fraunces (a variable serif with optical-sizing) for display. Geist for body. No Inter, no Arial, no generic system stack.
- **Warm palette.** Cream background (`#FBF9F4`), ink black text, terracotta accent (`#C75D3F`), sage green for positive signals. No cold blues, no AI-purple gradients.
- **Grain overlay.** A subtle SVG noise layer adds depth without being heavy.
- **Editorial spacing.** Generous whitespace; display type breaks the baseline grid intentionally.
- **Micro-motion.** Staggered fade-ups on lists, a brand marquee, a rotating logo on hover, animated score rings. Nothing gimmicky.

Every screen has one hero moment and one clear action. If a user finishes a session in 90 seconds without reading a spec sheet, the product has done its job.

---

## License

MIT — do whatever you like, but please don't resell it as "the definitive Indian car advisor" without improving it first.

---

Made for India. Made to be honest.

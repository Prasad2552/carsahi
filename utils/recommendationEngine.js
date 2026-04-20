// CarSahi Recommendation Engine
// Weighted, multi-factor scoring that mimics how an experienced advisor thinks.
//
// Inputs (from the questionnaire):
//   budget:         [min, max] in INR Lakhs
//   usage:          'city' | 'highway' | 'mixed'
//   roads:          'smooth' | 'mixed' | 'bad'
//   priorities:     array of 'mileage' | 'performance' | 'comfort' | 'features' | 'safety'
//   transmission:   'manual' | 'automatic' | 'any'
//   fuel:           'petrol' | 'diesel' | 'cng' | 'hybrid' | 'electric' | 'any'
//   seating:        5 | 7 | 'any'
//   bodyType:       'hatchback' | 'sedan' | 'suv' | 'mpv' | 'any'
//
// Output:
//   [{ car, score, rank, reasons[], tradeoffs[], priceFit, personalSummary }, ...]  top-3

import { cars } from "@/data/cars";

/* ---------- helpers ---------- */

const matchUsage = (carTags, usage) => {
  if (usage === "city") return carTags.includes("city") ? 1 : 0.4;
  if (usage === "highway")
    return carTags.includes("highway") ? 1 : carTags.includes("mixed") ? 0.6 : 0.3;
  // mixed
  if (carTags.includes("mixed")) return 1;
  if (carTags.includes("city") || carTags.includes("highway")) return 0.7;
  return 0.4;
};

const matchRoads = (car, roads) => {
  if (roads === "bad") {
    if (car.groundClearance >= 195) return 1;
    if (car.groundClearance >= 180) return 0.75;
    if (car.groundClearance >= 170) return 0.5;
    return 0.25;
  }
  if (roads === "mixed") {
    if (car.groundClearance >= 180) return 1;
    if (car.groundClearance >= 165) return 0.85;
    return 0.6;
  }
  // smooth
  return 1;
};

const matchTransmission = (car, transmission) => {
  if (transmission === "any") return 1;
  const t = car.transmissions.map((x) => x.toLowerCase());
  if (transmission === "manual") return t.includes("manual") ? 1 : 0.1;
  // automatic — accept true auto, DCT, CVT, e-CVT, DSG, iVT, AMT. AMT is last resort.
  const hasTrueAuto = t.some((x) =>
    ["automatic", "dct", "cvt", "e-cvt", "dsg", "ivt", "e-hev"].includes(x)
  );
  if (hasTrueAuto) return 1;
  if (t.includes("amt") || t.includes("imt")) return 0.5;
  return 0.1;
};

const matchFuel = (car, fuel) => {
  if (fuel === "any") return 1;
  const f = car.fuelTypes.map((x) => x.toLowerCase());
  return f.includes(fuel.toLowerCase()) ? 1 : 0;
};

const matchSeating = (car, seating) => {
  if (seating === "any") return 1;
  if (seating === 7) return car.seating >= 7 ? 1 : 0;
  return car.seating >= 5 ? 1 : 0;
};

const matchBodyType = (car, bodyType) => {
  if (bodyType === "any") return 1;
  const b = car.bodyType.toLowerCase();
  if (bodyType === "hatchback") return b.includes("hatch") ? 1 : 0;
  if (bodyType === "sedan") return b.includes("sedan") ? 1 : 0;
  if (bodyType === "suv") return b.includes("suv") ? 1 : 0;
  if (bodyType === "mpv") return b.includes("mpv") ? 1 : 0;
  return 0.5;
};

/* ---------- budget fit (soft bounds, not hard cut) ---------- */
const matchBudget = (car, budget) => {
  const [min, max] = budget;
  const carMin = car.priceMin;
  const carMax = car.priceMax;

  // perfect fit if some variant overlaps the user's range
  if (carMin <= max && carMax >= min) {
    // deeper overlap = better
    const overlap =
      Math.min(carMax, max) - Math.max(carMin, min);
    const range = Math.max(max - min, 1);
    return 0.75 + Math.min(overlap / range, 1) * 0.25;
  }
  // car is more expensive than the max — penalise proportionally
  if (carMin > max) {
    const over = carMin - max;
    if (over <= 1) return 0.7;
    if (over <= 3) return 0.4;
    return 0.05;
  }
  // car is cheaper than the min — buyer can upgrade variants; small penalty
  if (carMax < min) {
    const under = min - carMax;
    if (under <= 1) return 0.7;
    if (under <= 3) return 0.45;
    return 0.2;
  }
  return 0.5;
};

/* ---------- priority alignment ---------- */
const priorityScore = (car, priorities) => {
  if (!priorities || priorities.length === 0) return 0.7;
  let total = 0;
  priorities.forEach((p) => {
    switch (p) {
      case "mileage":
        total +=
          car.mileage >= 22 ? 1 : car.mileage >= 18 ? 0.75 : car.mileage >= 15 ? 0.5 : 0.25;
        break;
      case "performance":
        total +=
          car.enginePower >= 150
            ? 1
            : car.enginePower >= 115
            ? 0.75
            : car.enginePower >= 90
            ? 0.5
            : 0.3;
        break;
      case "comfort":
        // proxy: higher seating + larger car + good clearance
        total +=
          (car.tags.includes("comfort") ? 0.6 : 0.2) +
          (car.seating >= 7 ? 0.2 : 0.1) +
          (car.bootSpace >= 380 ? 0.2 : 0.1);
        break;
      case "features":
        total += car.tags.includes("features") ? 1 : car.priceMax >= 14 ? 0.7 : 0.4;
        break;
      case "safety":
        total +=
          car.safetyRating >= 5
            ? 1
            : car.safetyRating >= 4
            ? 0.7
            : car.safetyRating >= 3
            ? 0.45
            : 0.2;
        break;
      default:
        total += 0.5;
    }
  });
  return Math.min(total / priorities.length, 1);
};

/* ---------- reason builders ---------- */
const buildReasons = (car, input, scores) => {
  const reasons = [];

  // budget
  if (scores.budget >= 0.9)
    reasons.push(
      `Sits squarely inside your ₹${input.budget[0]}–${input.budget[1]}L budget, leaving room for a better variant.`
    );
  else if (scores.budget >= 0.7)
    reasons.push(
      `Overlaps your budget — entry variants come in under ₹${input.budget[1]}L.`
    );

  // usage
  if (input.usage === "city" && car.tags.includes("city"))
    reasons.push("Designed to be easy in stop-start city traffic and tight parking.");
  if (input.usage === "highway" && car.tags.includes("highway"))
    reasons.push("Stable, planted and comfortable on long expressway drives.");
  if (input.usage === "mixed")
    reasons.push("Equally at home in the city and on weekend highway runs.");

  // roads
  if (input.roads === "bad" && car.groundClearance >= 195)
    reasons.push(
      `${car.groundClearance}mm ground clearance shrugs off potholes and bad roads.`
    );
  else if (input.roads === "mixed" && car.groundClearance >= 180)
    reasons.push(`Confident ${car.groundClearance}mm clearance for mixed road quality.`);

  // priorities
  if (input.priorities?.includes("mileage") && car.mileage >= 20)
    reasons.push(
      car.fuelTypes.includes("Electric")
        ? `${car.mileage}km certified range keeps running costs at near-zero.`
        : `Excellent ${car.mileage} km/l keeps running costs low.`
    );
  if (input.priorities?.includes("performance") && car.enginePower >= 140)
    reasons.push(`${car.enginePower} hp gives it genuine highway muscle.`);
  if (input.priorities?.includes("safety") && car.safetyRating >= 5)
    reasons.push("5-star Global NCAP crash rating — among the safest in its class.");
  if (input.priorities?.includes("features") && car.tags.includes("features"))
    reasons.push("Loaded with segment-leading tech and convenience features.");
  if (input.priorities?.includes("comfort") && car.tags.includes("comfort"))
    reasons.push("Ride and cabin comfort are this car's defining strengths.");

  // pick one signature strength from the car itself
  if (car.strengths?.length) {
    const alreadyCovered = reasons.some((r) =>
      car.strengths[0].toLowerCase().split(" ").slice(0, 3).join(" ")
        .includes(r.toLowerCase().split(" ").slice(0, 3).join(" "))
    );
    if (!alreadyCovered) reasons.push(car.strengths[0]);
  }

  // seating
  if (input.seating === 7 && car.seating >= 7)
    reasons.push(`Genuine ${car.seating}-seat capacity for larger families.`);

  return reasons.slice(0, 5);
};

const buildTradeoffs = (car, input, scores) => {
  const trade = [];

  // budget stretch
  if (scores.budget < 0.7) {
    if (car.priceMin > input.budget[1])
      trade.push(
        `Starts at ₹${car.priceMin}L — a stretch of about ₹${(
          car.priceMin - input.budget[1]
        ).toFixed(1)}L above your ceiling.`
      );
    else if (car.priceMax < input.budget[0])
      trade.push(
        "Priced below your range — you'd likely go top-variant, which is fine but limits options."
      );
  }

  // low clearance for bad roads
  if (input.roads === "bad" && car.groundClearance < 180)
    trade.push(
      `Ground clearance is ${car.groundClearance}mm — you'll need to be careful on broken roads.`
    );

  // transmission mismatch
  if (input.transmission === "automatic" && scores.transmission === 0.5)
    trade.push(
      "Only an AMT automatic is available — smoother than manual, but not as slick as a true auto."
    );

  // fuel type missing
  if (input.fuel !== "any" && scores.fuel === 0)
    trade.push(`${input.fuel[0].toUpperCase() + input.fuel.slice(1)} is not offered on this model.`);

  // safety concern
  if (input.priorities?.includes("safety") && car.safetyRating < 4)
    trade.push(`Crash-test rating (${car.safetyRating}★) trails the class leaders.`);

  // mileage concern
  if (input.priorities?.includes("mileage") && car.mileage < 17)
    trade.push(
      car.fuelTypes.includes("Electric")
        ? `Certified range of ${car.mileage}km may require planning on longer trips.`
        : `Real-world mileage (${car.mileage} km/l) is modest — a concern if fuel bills matter.`
    );

  // one authentic weakness from the car
  if (car.weaknesses?.length) {
    const pick = car.weaknesses.find(
      (w) => !trade.some((t) => t.toLowerCase().includes(w.toLowerCase().split(" ")[0]))
    );
    if (pick) trade.push(pick);
  }

  return trade.slice(0, 4);
};

/* ---------- segment detection ---------- */
const getSegment = (budget) => {
  const max = budget[1];
  if (max >= 50) return "luxury";
  if (max >= 30) return "premium";
  if (max >= 15) return "mid";
  return "budget";
};

/* ---------- personalised one-line summary per result ---------- */
const buildPersonalSummary = (car, input) => {
  const isEV = car.fuelTypes.includes("Electric");
  const budget = `₹${input.budget[0]}–${input.budget[1]}L`;
  const segment = getSegment(input.budget);

  const usageMap = {
    city: "city commuting",
    highway: "highway driving",
    mixed: "mixed city and highway use",
  };
  const roadMap = {
    smooth: "smooth roads",
    mixed: "mixed road conditions",
    bad: "rough, pothole-heavy roads",
  };

  const usage = usageMap[input.usage] || "daily use";
  const roads = roadMap[input.roads] || "Indian roads";
  const topPriority = input.priorities?.[0];

  // Premium/luxury buyers get a different tone
  if (segment === "luxury") {
    const hook = `At the ${budget} level, ${car.name} delivers ${car.enginePower} PS of refined performance with a cabin that matches the expectation.`;
    let detail = "";
    if (topPriority === "comfort") detail = " Ride refinement and cabin insulation are what define this car.";
    else if (topPriority === "performance") detail = ` ${car.enginePower} PS with an effortless automatic — built for those who drive to enjoy it.`;
    else if (topPriority === "safety") detail = ` Its 5-star NCAP rating brings peace of mind at every speed.`;
    else if (topPriority === "features") detail = " Segment-leading technology and a premium user experience come standard.";
    return hook + detail;
  }
  if (segment === "premium") {
    const hook = `For buyers stepping into the premium bracket, ${car.name} balances refinement, capability and prestige within your ${budget} budget.`;
    let detail = "";
    if (car.tags.includes("performance")) detail = ` ${car.enginePower} PS gives it a confident, unhurried character on open roads.`;
    else if (car.tags.includes("comfort")) detail = " Ride quality and cabin finish are what justify the price jump.";
    return hook + detail;
  }

  const hook = isEV
    ? `For ${usage} with near-zero running cost, ${car.name}'s ${car.mileage}km certified range covers your daily needs.`
    : `Tailored for ${usage} on ${roads}, well within your ${budget} budget.`;

  let detail = "";
  if (topPriority === "safety" && car.safetyRating >= 5) {
    detail = " Its 5-star NCAP safety directly answers your top priority.";
  } else if (topPriority === "safety" && car.safetyRating >= 4) {
    detail = ` A strong ${car.safetyRating}-star NCAP rating for your safety focus.`;
  } else if (topPriority === "mileage") {
    if (isEV) {
      detail = " Zero fuel cost makes it the most economical option for you.";
    } else if (car.mileage >= 22) {
      detail = ` ${car.mileage} km/l keeps your running costs among the lowest in the segment.`;
    } else if (car.mileage >= 18) {
      detail = ` Solid ${car.mileage} km/l efficiency aligns with your fuel-economy priority.`;
    }
  } else if (topPriority === "performance" && car.enginePower >= 120) {
    detail = ` Its ${car.enginePower} PS gives you confident, effortless power when you need it.`;
  } else if (topPriority === "features" && car.tags.includes("features")) {
    detail = " It leads its segment in cabin technology and convenience features.";
  } else if (topPriority === "comfort" && car.tags.includes("comfort")) {
    detail = " Ride quality and cabin refinement are precisely where this car excels.";
  } else if (car.safetyRating >= 5) {
    detail = " A 5-star safety bonus you'll appreciate on every journey.";
  }

  return hook + detail;
};

/* ---------- one-line final verdict ---------- */
const buildFinalVerdict = (car, input, scores) => {
  const isEV = car.fuelTypes.includes("Electric");
  const segment = getSegment(input.budget);

  // Lead clause — primary strength for this user
  let lead;
  if (segment === "luxury" || segment === "premium") {
    lead = "A premium ownership experience";
  } else if (scores.budget >= 0.9 && input.priorities?.includes("mileage")) {
    lead = "Best-value, lowest-running-cost choice in your budget";
  } else if (car.safetyRating >= 5 && input.priorities?.includes("safety")) {
    lead = "The safest pick in your shortlist";
  } else if (input.usage === "city" && car.tags.includes("city")) {
    lead = "Optimised for the city-heavy driving you described";
  } else if (input.usage === "highway" && car.tags.includes("highway")) {
    lead = "Built for the long-highway runs you have in mind";
  } else if (input.roads === "bad" && car.groundClearance >= 195) {
    lead = "Handles rough Indian roads better than most rivals";
  } else if (car.tags.includes("performance") && input.priorities?.includes("performance")) {
    lead = "Strongest performer in its class for your use case";
  } else {
    lead = "A strong all-round match for your requirements";
  }

  // Caveat clause — most relevant trade-off for this user
  let caveat;
  if (input.roads === "bad" && car.groundClearance < 175) {
    caveat = "but the low clearance needs careful handling on rough roads.";
  } else if (isEV && input.usage === "highway") {
    caveat = "just plan charging stops on longer highway runs.";
  } else if (scores.transmission === 0.5) {
    caveat = "the AMT isn't as smooth as a true automatic in heavy traffic.";
  } else if (!isEV && car.fuelTypes.length === 1 && car.fuelTypes[0] === "Diesel") {
    caveat = "diesel-only — running cost benefits are best realised on highways.";
  } else if (car.safetyRating < 3) {
    caveat = "crash-test safety is below class average — something to weigh up.";
  } else if (segment !== "budget" && car.brand === "MG") {
    caveat = "factor in MG's developing service network for long-term peace of mind.";
  } else if ((segment === "luxury" || segment === "premium") && car.groundClearance < 155) {
    caveat = "exercise caution over speedbreakers and flooded city roads.";
  } else {
    caveat = "minimal compromises for your specific situation.";
  }

  return `${lead} — ${caveat}`;
};

/* ---------- main entry point ---------- */

export function recommendCars(input) {
  const WEIGHTS = {
    budget: 0.30,
    usage: 0.10,
    roads: 0.12,
    priorities: 0.22,
    transmission: 0.10,
    fuel: 0.08,
    seating: 0.04,
    bodyType: 0.04,
  };

  const scored = cars.map((car) => {
    const scores = {
      budget: matchBudget(car, input.budget),
      usage: matchUsage(car.tags, input.usage),
      roads: matchRoads(car, input.roads),
      priorities: priorityScore(car, input.priorities),
      transmission: matchTransmission(car, input.transmission),
      fuel: matchFuel(car, input.fuel),
      seating: matchSeating(car, input.seating),
      bodyType: matchBodyType(car, input.bodyType),
    };

    // hard filters — unrealistic matches get knocked out
    if (scores.fuel === 0 && input.fuel !== "any") scores.final = 0;
    if (scores.seating === 0 && input.seating !== "any") scores.final = 0;
    if (scores.bodyType === 0 && input.bodyType !== "any") scores.final = 0;

    const final =
      scores.final !== undefined
        ? scores.final
        : Object.keys(WEIGHTS).reduce(
            (sum, k) => sum + scores[k] * WEIGHTS[k],
            0
          );

    return {
      car,
      score: final,
      subscores: scores,
    };
  });

  const segment = getSegment(input.budget);

  // For premium/luxury buyers apply a segment-awareness bonus to comfort/features scoring
  if (segment === "premium" || segment === "luxury") {
    scored.forEach((s) => {
      const hasPremiumTag = s.car.tags.includes("luxury") || s.car.tags.includes("premium");
      if (hasPremiumTag) {
        s.score = Math.min(s.score * 1.06, 1); // up to 6% lift for on-segment cars
      }
    });
  }

  const top = scored
    .filter((s) => s.score > 0.35)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((item, i) => ({
      car: item.car,
      score: Math.round(item.score * 100),
      rank: i + 1,
      reasons: buildReasons(item.car, input, item.subscores),
      tradeoffs: buildTradeoffs(item.car, input, item.subscores),
      priceFit: item.subscores.budget >= 0.9 ? "perfect" : item.subscores.budget >= 0.7 ? "good" : "stretch",
      personalSummary: buildPersonalSummary(item.car, input),
      finalVerdict: buildFinalVerdict(item.car, input, item.subscores),
    }));

  return top;
}

/* Pretty summary line for the results page */
export function buildSummary(input) {
  const usageText = {
    city: "mostly city driving",
    highway: "a lot of highway miles",
    mixed: "a mix of city and highway",
  }[input.usage];

  const roadText = {
    smooth: "smooth roads",
    mixed: "mixed road conditions",
    bad: "rough, pothole-heavy roads",
  }[input.roads];

  const priorities =
    input.priorities?.length > 0
      ? input.priorities.join(", ")
      : "an all-round package";

  return `You want a car for ${usageText} on ${roadText}, within ₹${input.budget[0]}–${input.budget[1]} lakhs, and you care most about ${priorities}.`;
}

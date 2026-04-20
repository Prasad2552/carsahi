import { NextResponse } from "next/server";
import { recommendCars, buildSummary } from "@/utils/recommendationEngine";

export async function POST(request) {
  try {
    const input = await request.json();

    // Validate
    if (!input.budget || !Array.isArray(input.budget)) {
      return NextResponse.json(
        { error: "Budget range is required." },
        { status: 400 }
      );
    }

    const results = recommendCars(input);
    const summary = buildSummary(input);

    return NextResponse.json({
      results,
      summary,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

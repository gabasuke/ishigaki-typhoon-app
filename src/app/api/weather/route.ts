import { NextResponse } from "next/server";
import { getWeatherData } from "@/lib/jma/client";

export const runtime = "nodejs";

export async function GET() {
  try {
    const data = await getWeatherData();
    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "public, s-maxage=600, stale-while-revalidate=60",
      },
    });
  } catch (error) {
    console.error("[API/weather]", error);
    return NextResponse.json(
      { error: "気象データの取得に失敗しました" },
      { status: 500 }
    );
  }
}

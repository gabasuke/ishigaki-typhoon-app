import { NextResponse } from "next/server";
import { getWeatherData } from "@/lib/jma/client";

export const runtime = "nodejs";

export async function GET() {
  try {
    const data = await getWeatherData();
    return NextResponse.json({
      warnings: data.warnings,
      hasTyphoonAlert: data.hasTyphoonAlert,
      headlineText: data.headlineText,
      publishedAt: data.publishedAt,
    }, {
      headers: {
        "Cache-Control": "public, s-maxage=600, stale-while-revalidate=60",
      },
    });
  } catch (error) {
    console.error("[API/alerts]", error);
    return NextResponse.json(
      { error: "警報データの取得に失敗しました" },
      { status: 500 }
    );
  }
}

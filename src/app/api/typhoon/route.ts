import { NextResponse } from "next/server";
import { typhoonProvider } from "@/lib/jma/typhoon-provider";

export const runtime = "nodejs";

export async function GET() {
  try {
    const typhoons = await typhoonProvider.getActiveTyphoons();
    return NextResponse.json({ typhoons, source: "mock" }, {
      headers: {
        "Cache-Control": "public, s-maxage=600, stale-while-revalidate=60",
      },
    });
  } catch (error) {
    console.error("[API/typhoon]", error);
    return NextResponse.json(
      { error: "台風データの取得に失敗しました" },
      { status: 500 }
    );
  }
}

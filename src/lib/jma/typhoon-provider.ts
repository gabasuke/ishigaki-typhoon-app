import { TyphoonData } from "@/types";

// フェーズ2で実データプロバイダー(DMDATA.JP等)に差し替え可能なインターフェース
export interface TyphoonDataProvider {
  getActiveTyphoons(): Promise<TyphoonData[]>;
}

// モックデータプロバイダー（フェーズ1用）
export class MockTyphoonDataProvider implements TyphoonDataProvider {
  async getActiveTyphoons(): Promise<TyphoonData[]> {
    // 台風シーズン(8-9月)のデモ用モックデータ
    return [
      {
        id: "T2410",
        name: "SHANSHAN",
        nameJa: "シャンシャン",
        currentPosition: { lat: 22.5, lng: 128.5 },
        intensity: "TY",
        centralPressure: 940,
        maxWindSpeed: 45,
        track: [
          { time: "2024-08-28T00:00:00+09:00", lat: 18.0, lng: 131.0 },
          { time: "2024-08-29T00:00:00+09:00", lat: 20.0, lng: 130.0 },
          { time: "2024-08-30T00:00:00+09:00", lat: 22.5, lng: 128.5 },
        ],
        forecast: [
          {
            time: "2024-08-31T00:00:00+09:00",
            lat: 25.0,
            lng: 127.0,
            probabilityCircleRadius: 110,
            intensity: "TY",
          },
          {
            time: "2024-09-01T00:00:00+09:00",
            lat: 28.0,
            lng: 126.0,
            probabilityCircleRadius: 170,
            intensity: "STS",
          },
        ],
        distanceFromIshigaki: 280,
        updatedAt: new Date().toISOString(),
      },
    ];
  }
}

// 現在アクティブなプロバイダー（フェーズ2でDMDATAプロバイダーに切り替え）
export const typhoonProvider: TyphoonDataProvider = new MockTyphoonDataProvider();

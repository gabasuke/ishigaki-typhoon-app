"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { TyphoonData } from "@/types";

// 石垣島座標
const ISHIGAKI = { lat: 24.3448, lng: 124.1572 };

const INTENSITY_COLOR: Record<string, string> = {
  TY: "#ef4444",
  STS: "#f97316",
  TS: "#f59e0b",
  TD: "#84cc16",
};

interface Props {
  typhoons: TyphoonData[];
}

export default function TyphoonMapClient({ typhoons }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    // マップ初期化
    const map = L.map(containerRef.current, {
      center: [ISHIGAKI.lat, ISHIGAKI.lng],
      zoom: 5,
      zoomControl: false,
      attributionControl: true,
    });
    mapRef.current = map;

    // ズームコントロール（右下）
    L.control.zoom({ position: "bottomright" }).addTo(map);

    // CartoDB Dark タイル（無料・APIキー不要）
    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: "abcd",
        maxZoom: 10,
      }
    ).addTo(map);

    // 石垣島マーカー（divIcon）
    const ishigakiIcon = L.divIcon({
      html: `
        <div style="
          width:12px; height:12px;
          background:#00d4c8;
          border:2px solid rgba(0,212,200,0.5);
          border-radius:50%;
          box-shadow: 0 0 12px rgba(0,212,200,0.8), 0 0 4px rgba(0,212,200,1);
        "></div>
      `,
      className: "",
      iconSize: [12, 12],
      iconAnchor: [6, 6],
    });

    const ishigakiMarker = L.marker([ISHIGAKI.lat, ISHIGAKI.lng], {
      icon: ishigakiIcon,
    }).addTo(map);
    ishigakiMarker.bindTooltip("石垣島", {
      permanent: true,
      direction: "right",
      offset: [10, 0],
      className: "leaflet-tooltip-dark",
    });

    // 石垣島中心の距離円（300km・500km）
    L.circle([ISHIGAKI.lat, ISHIGAKI.lng], {
      radius: 300_000,
      color: "rgba(0,212,200,0.3)",
      weight: 1,
      fillColor: "rgba(0,212,200,0.03)",
      fillOpacity: 1,
      dashArray: "4 6",
    }).addTo(map);

    L.circle([ISHIGAKI.lat, ISHIGAKI.lng], {
      radius: 500_000,
      color: "rgba(0,212,200,0.12)",
      weight: 1,
      fillOpacity: 0,
      dashArray: "2 8",
    }).addTo(map);

    // 台風データを描画
    for (const typhoon of typhoons) {
      const color = INTENSITY_COLOR[typhoon.intensity] ?? "#f59e0b";

      // 過去進路ライン
      if (typhoon.track.length > 0) {
        const trackPoints: [number, number][] = typhoon.track.map((p) => [
          p.lat,
          p.lng,
        ]);
        // 現在位置も含める
        trackPoints.push([typhoon.currentPosition.lat, typhoon.currentPosition.lng]);

        L.polyline(trackPoints, {
          color: "rgba(200,200,220,0.5)",
          weight: 2,
          dashArray: undefined,
        }).addTo(map);
      }

      // 予報進路ライン（現在位置→予報点）
      if (typhoon.forecast.length > 0) {
        const forecastPoints: [number, number][] = [
          [typhoon.currentPosition.lat, typhoon.currentPosition.lng],
          ...typhoon.forecast.map((p) => [p.lat, p.lng] as [number, number]),
        ];

        L.polyline(forecastPoints, {
          color,
          weight: 2,
          dashArray: "6 5",
          opacity: 0.8,
        }).addTo(map);

        // 予報円
        for (const fp of typhoon.forecast) {
          L.circle([fp.lat, fp.lng], {
            radius: fp.probabilityCircleRadius * 1000,
            color,
            weight: 1.5,
            fillColor: color,
            fillOpacity: 0.06,
            opacity: 0.5,
          }).addTo(map);

          // 予報点マーカー
          const forecastIcon = L.divIcon({
            html: `<div style="
              width:8px; height:8px;
              background:${color};
              border:1.5px solid rgba(255,255,255,0.4);
              border-radius:50%;
              opacity:0.8;
            "></div>`,
            className: "",
            iconSize: [8, 8],
            iconAnchor: [4, 4],
          });
          L.marker([fp.lat, fp.lng], { icon: forecastIcon }).addTo(map);
        }
      }

      // 現在位置マーカー（パルスアニメーション）
      const typhoonIcon = L.divIcon({
        html: `
          <div style="position:relative; width:32px; height:32px;">
            <div style="
              position:absolute; inset:0;
              background:${color};
              border-radius:50%;
              opacity:0.2;
              animation:typhoon-pulse 1.5s ease-out infinite;
            "></div>
            <div style="
              position:absolute; inset:6px;
              background:${color};
              border:2px solid white;
              border-radius:50%;
              display:flex; align-items:center; justify-content:center;
              font-size:10px;
            ">🌀</div>
          </div>
          <style>
            @keyframes typhoon-pulse {
              0% { transform: scale(1); opacity:0.4; }
              100% { transform: scale(2.5); opacity:0; }
            }
          </style>
        `,
        className: "",
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });

      const typhoonMarker = L.marker(
        [typhoon.currentPosition.lat, typhoon.currentPosition.lng],
        { icon: typhoonIcon }
      ).addTo(map);

      typhoonMarker.bindTooltip(
        `<div style="font-size:11px; line-height:1.6;">
          <strong>${typhoon.nameJa}（${typhoon.name}）</strong><br>
          中心気圧: ${typhoon.centralPressure}hPa<br>
          最大風速: ${typhoon.maxWindSpeed}m/s<br>
          石垣島まで: ${typhoon.distanceFromIshigaki}km
        </div>`,
        {
          direction: "top",
          offset: [0, -18],
          className: "leaflet-tooltip-dark",
        }
      );
    }

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [typhoons]);

  return (
    <>
      <style>{`
        .leaflet-tooltip-dark {
          background: rgba(7,21,40,0.95) !important;
          border: 1px solid rgba(26,58,92,0.8) !important;
          color: #d9ecf7 !important;
          font-family: var(--font-noto), sans-serif !important;
          font-size: 11px !important;
          border-radius: 6px !important;
          padding: 4px 8px !important;
          box-shadow: 0 4px 12px rgba(0,0,0,0.5) !important;
        }
        .leaflet-tooltip-dark::before {
          display: none !important;
        }
        .leaflet-control-attribution {
          background: rgba(4,13,24,0.85) !important;
          color: #567a96 !important;
          font-size: 9px !important;
        }
        .leaflet-control-attribution a { color: #567a96 !important; }
        .leaflet-control-zoom a {
          background: rgba(10,30,53,0.9) !important;
          color: #d9ecf7 !important;
          border-color: rgba(26,58,92,0.8) !important;
        }
        .leaflet-control-zoom a:hover {
          background: rgba(0,212,200,0.15) !important;
        }
      `}</style>
      <div ref={containerRef} style={{ width: "100%", height: "100%" }} />
    </>
  );
}

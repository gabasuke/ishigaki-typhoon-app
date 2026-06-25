"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { YearlyStats } from "@/lib/statistics/data";

interface Props {
  data: YearlyStats[];
  avgPerYear: number;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  const count = payload[0].value as number;
  return (
    <div
      className="rounded-lg px-3 py-2.5 text-xs"
      style={{
        background: "rgba(7,21,40,0.97)",
        border: "1px solid rgba(26,58,92,0.9)",
        color: "#d9ecf7",
        boxShadow: "0 4px 16px rgba(0,0,0,0.5)",
      }}
    >
      <div className="font-display text-sm mb-1">{label}年</div>
      <div>
        接近数:{" "}
        <span style={{ color: count >= 5 ? "#ef4444" : count >= 3 ? "#f59e0b" : "#00d4c8" }}>
          {count}個
        </span>
      </div>
    </div>
  );
};

export default function YearlyTrendChart({ data, avgPerYear }: Props) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#00d4c8" stopOpacity={0.2} />
            <stop offset="95%" stopColor="#00d4c8" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid
          strokeDasharray="3 4"
          stroke="rgba(26,58,92,0.5)"
          vertical={false}
        />
        <XAxis
          dataKey="year"
          tick={{ fill: "#567a96", fontSize: 10, fontFamily: "var(--font-noto)" }}
          axisLine={{ stroke: "rgba(26,58,92,0.5)" }}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: "#567a96", fontSize: 10 }}
          axisLine={false}
          tickLine={false}
          domain={[0, 8]}
          ticks={[0, 2, 4, 6, 8]}
          tickFormatter={(v) => `${v}個`}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ stroke: "rgba(0,212,200,0.3)", strokeWidth: 1 }} />
        <ReferenceLine
          y={avgPerYear}
          stroke="rgba(0,212,200,0.4)"
          strokeDasharray="4 4"
          label={{
            value: `平均 ${avgPerYear}個`,
            fill: "#00d4c8",
            fontSize: 9,
            position: "right",
          }}
        />
        <Area
          type="monotone"
          dataKey="count"
          stroke="#00d4c8"
          strokeWidth={2}
          fill="url(#areaGrad)"
          dot={{ fill: "#00d4c8", strokeWidth: 0, r: 3 }}
          activeDot={{ fill: "#00d4c8", r: 5, stroke: "rgba(0,212,200,0.3)", strokeWidth: 4 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

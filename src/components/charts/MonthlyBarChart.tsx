"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine,
} from "recharts";
import { MonthlyStats } from "@/lib/statistics/data";

interface Props {
  data: MonthlyStats[];
  currentMonth: number;
}

function getBarColor(prob: number): string {
  if (prob >= 60) return "#ef4444";
  if (prob >= 40) return "#f97316";
  if (prob >= 20) return "#f59e0b";
  return "#567a96";
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload as MonthlyStats;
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
      <div className="font-display text-sm mb-1" style={{ color: "#d9ecf7" }}>
        {label}
      </div>
      <div className="space-y-0.5">
        <div>
          接近確率:{" "}
          <span style={{ color: getBarColor(d.probability) }}>
            {d.probability}%
          </span>
        </div>
        <div style={{ color: "#567a96" }}>
          年平均: {d.avgPerYear.toFixed(2)}個
        </div>
        <div style={{ color: "#567a96" }}>
          30年合計: {d.totalIn30Years}個
        </div>
      </div>
    </div>
  );
};

export default function MonthlyBarChart({ data, currentMonth }: Props) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid
          strokeDasharray="3 4"
          stroke="rgba(26,58,92,0.5)"
          vertical={false}
        />
        <XAxis
          dataKey="monthShort"
          tick={{ fill: "#567a96", fontSize: 11, fontFamily: "var(--font-noto)" }}
          axisLine={{ stroke: "rgba(26,58,92,0.5)" }}
          tickLine={false}
        />
        <YAxis
          tickFormatter={(v) => `${v}%`}
          tick={{ fill: "#567a96", fontSize: 10 }}
          axisLine={false}
          tickLine={false}
          domain={[0, 80]}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
        <ReferenceLine
          y={50}
          stroke="rgba(239,68,68,0.2)"
          strokeDasharray="4 4"
          label={{ value: "50%", fill: "#567a96", fontSize: 9, position: "right" }}
        />
        <Bar dataKey="probability" radius={[3, 3, 0, 0]} maxBarSize={40}>
          {data.map((entry) => (
            <Cell
              key={entry.month}
              fill={
                entry.month === currentMonth
                  ? `${getBarColor(entry.probability)}`
                  : `${getBarColor(entry.probability)}aa`
              }
              stroke={
                entry.month === currentMonth
                  ? getBarColor(entry.probability)
                  : "transparent"
              }
              strokeWidth={entry.month === currentMonth ? 1.5 : 0}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

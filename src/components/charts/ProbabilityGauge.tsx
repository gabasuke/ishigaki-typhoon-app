"use client";

import { RadialBarChart, RadialBar, ResponsiveContainer } from "recharts";

interface Props {
  value: number;      // 0〜100
  label: string;
  sublabel?: string;
  color: string;
}

export default function ProbabilityGauge({ value, label, sublabel, color }: Props) {
  const data = [
    { value: 100, fill: "rgba(26,58,92,0.4)" },
    { value,      fill: color },
  ];

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative w-24 h-24">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            cx="50%"
            cy="50%"
            innerRadius="68%"
            outerRadius="100%"
            startAngle={225}
            endAngle={-45}
            data={data}
            barSize={7}
          >
            <RadialBar dataKey="value" cornerRadius={4} background={false} />
          </RadialBarChart>
        </ResponsiveContainer>
        {/* Center value */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div
            className="font-display text-xl leading-none"
            style={{ color }}
          >
            {value}
          </div>
          <div className="text-xs" style={{ color: "#567a96" }}>%</div>
        </div>
      </div>
      <div className="text-center">
        <div className="text-sm font-body font-medium" style={{ color: "#d9ecf7" }}>
          {label}
        </div>
        {sublabel && (
          <div className="text-xs mt-0.5" style={{ color: "#567a96" }}>
            {sublabel}
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";

const data = [
  { day: "Mon", generations: 24, deploys: 6 },
  { day: "Tue", generations: 38, deploys: 9 },
  { day: "Wed", generations: 52, deploys: 14 },
  { day: "Thu", generations: 41, deploys: 11 },
  { day: "Fri", generations: 67, deploys: 22 },
  { day: "Sat", generations: 89, deploys: 31 },
  { day: "Sun", generations: 76, deploys: 28 }
];

export function UsageChart() {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="gen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a855f7" stopOpacity={0.6} />
              <stop offset="100%" stopColor="#a855f7" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="dep" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.5} />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
          <XAxis
            dataKey="day"
            stroke="rgba(255,255,255,0.4)"
            tick={{ fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            stroke="rgba(255,255,255,0.4)"
            tick={{ fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              background: "rgba(10, 10, 20, 0.9)",
              border: "1px solid rgba(168, 85, 247, 0.3)",
              borderRadius: "12px",
              backdropFilter: "blur(20px)"
            }}
            labelStyle={{ color: "rgba(255,255,255,0.6)" }}
          />
          <Area
            type="monotone"
            dataKey="generations"
            stroke="#a855f7"
            strokeWidth={2}
            fill="url(#gen)"
          />
          <Area
            type="monotone"
            dataKey="deploys"
            stroke="#3b82f6"
            strokeWidth={2}
            fill="url(#dep)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

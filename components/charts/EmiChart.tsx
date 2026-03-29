"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { EmiPoint } from "@/types";

interface EmiChartProps {
  data: EmiPoint[];
}

export function EmiChart({ data }: EmiChartProps) {
  return (
    <div className="chart-wrap">
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="emiPaid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#7bb6ff" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#7bb6ff" stopOpacity={0.1} />
            </linearGradient>
            <linearGradient id="emiBalance" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#c6a9ff" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#c6a9ff" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#d2dbef44" />
          <XAxis dataKey="year" stroke="#5f6d8a" />
          <YAxis stroke="#5f6d8a" />
          <Tooltip
            contentStyle={{
              background: "#ffffffd9",
              borderRadius: "12px",
              border: "1px solid #d7def2",
            }}
          />
          <Area type="monotone" dataKey="paid" stroke="#4e90f2" fillOpacity={1} fill="url(#emiPaid)" />
          <Area
            type="monotone"
            dataKey="balance"
            stroke="#8f6df7"
            fillOpacity={1}
            fill="url(#emiBalance)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

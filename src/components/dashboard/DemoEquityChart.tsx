"use client";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

/** Demo account equity history. With no simulated trades placed, equity equals the virtual starting balance. */
export function DemoEquityChart({ data }: { data: { day: string; equity: number }[] }) {
  return (
    <div className="h-56 w-full">
      <ResponsiveContainer>
        <AreaChart data={data} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="eq" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#00B88A" stopOpacity={0.25} />
              <stop offset="1" stopColor="#00B88A" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#E4E8EE" vertical={false} />
          <XAxis dataKey="day" tick={{ fill: "#687586", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis domain={["dataMin - 500", "dataMax + 500"]} tick={{ fill: "#687586", fontSize: 11 }} axisLine={false} tickLine={false} width={60} tickFormatter={(v: number) => v.toLocaleString("en-US")} />
          <Tooltip formatter={(v) => [`USD ${Number(v).toLocaleString("en-US")} (virtual)`, "Demo equity"]} contentStyle={{ borderRadius: 12, border: "1px solid #E4E8EE" }} />
          <Area type="monotone" dataKey="equity" stroke="#00B88A" strokeWidth={2} fill="url(#eq)" isAnimationActive />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

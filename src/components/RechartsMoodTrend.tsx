"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

const data = [
  { day: "Mon", score: 4 },
  { day: "Tue", score: 3 },
  { day: "Wed", score: 2 },
  { day: "Thu", score: 4 },
  { day: "Fri", score: 5 },
  { day: "Sat", score: 4 },
  { day: "Sun", score: 3 },
];

export default function RechartsMoodTrend() {
  return (
    <div className="col-span-12 glass-card p-6 rounded-3xl shadow-sm border border-outline-variant/30">
      <h3 className="text-sm font-semibold text-on-surface-variant uppercase mb-6">Weekly Mood Trend</h3>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
            <XAxis 
              dataKey="day" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: "var(--color-on-surface-variant)", fontSize: 12 }}
              dy={10}
            />
            <YAxis 
              domain={[0, 5]} 
              ticks={[1, 2, 3, 4, 5]}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "var(--color-on-surface-variant)", fontSize: 12 }}
              tickFormatter={(val) => {
                const labels = ["", "Awful", "Bad", "Okay", "Good", "Great"];
                return labels[val];
              }}
            />
            <Tooltip 
              cursor={{ fill: "var(--color-surface-container-highest)", opacity: 0.4 }}
              contentStyle={{ borderRadius: "12px", border: "1px solid var(--color-outline-variant)", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}
            />
            <Bar dataKey="score" radius={[6, 6, 0, 0]}>
              {data.map((entry, index) => {
                // Color based on score
                let color = "var(--color-primary)";
                if (entry.score <= 2) color = "var(--color-error)";
                else if (entry.score === 3) color = "var(--color-tertiary)";
                return <Cell key={`cell-${index}`} fill={color} />;
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

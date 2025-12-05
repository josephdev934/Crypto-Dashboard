import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { useState } from "react";

const generateData = () => {
  const data = [];
  let value = 95000;
  const now = new Date();
  
  for (let i = 30; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    value = value + (Math.random() - 0.45) * 2000;
    data.push({
      date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      price: Math.round(value),
    });
  }
  return data;
};

const chartData = generateData();

const timeRanges = ["24H", "7D", "1M", "3M", "1Y", "ALL"];

export const PriceChart = () => {
  const [activeRange, setActiveRange] = useState("1M");

  return (
    <Card variant="glass" className="animate-fade-in" style={{ animationDelay: "300ms" }}>
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <CardTitle>Bitcoin Price Chart</CardTitle>
            <div className="flex items-baseline gap-3 mt-2">
              <span className="text-3xl font-bold font-mono">$97,234.56</span>
              <span className="text-success text-sm font-mono">+3.24%</span>
            </div>
          </div>
          <div className="flex gap-1 bg-secondary/50 rounded-lg p-1">
            {timeRanges.map((range) => (
              <button
                key={range}
                onClick={() => setActiveRange(range)}
                className={`px-3 py-1.5 text-sm rounded-md transition-all ${
                  activeRange === range
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(190 95% 50%)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(190 95% 50%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 30% 16%)" />
              <XAxis
                dataKey="date"
                stroke="hsl(215 20% 55%)"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="hsl(215 20% 55%)"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                domain={["dataMin - 2000", "dataMax + 2000"]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(222 47% 8%)",
                  border: "1px solid hsl(222 30% 16%)",
                  borderRadius: "8px",
                  fontFamily: "Space Mono, monospace",
                }}
                formatter={(value: number) => [`$${value.toLocaleString()}`, "Price"]}
              />
              <Area
                type="monotone"
                dataKey="price"
                stroke="hsl(190 95% 50%)"
                strokeWidth={2}
                fill="url(#priceGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

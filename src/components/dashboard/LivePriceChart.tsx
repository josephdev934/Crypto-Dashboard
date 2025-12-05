import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { useState } from "react";
import { useCoinChart, useCoinDetail } from "@/hooks/useCryptoData";
import { formatPrice, formatPercentage } from "@/lib/api";
import { Skeleton } from "@/components/ui/skeleton";

const timeRanges = [
  { label: "24H", days: 1 },
  { label: "7D", days: 7 },
  { label: "1M", days: 30 },
  { label: "3M", days: 90 },
  { label: "1Y", days: 365 },
  { label: "ALL", days: "max" },
];

interface LivePriceChartProps {
  coinId?: string;
}

export const LivePriceChart = ({ coinId = "bitcoin" }: LivePriceChartProps) => {
  const [activeRange, setActiveRange] = useState<number | string>(7);
  const { data: chartData, isLoading: chartLoading } = useCoinChart(coinId, activeRange);
  const { data: coinDetail, isLoading: detailLoading } = useCoinDetail(coinId);

  const processedData = chartData?.prices?.map(([timestamp, price]) => ({
    date: new Date(timestamp).toLocaleDateString("en-US", { 
      month: "short", 
      day: "numeric",
      hour: activeRange === 1 ? "2-digit" : undefined,
    }),
    price,
  })) || [];

  const isPositive = (coinDetail?.market_data?.price_change_percentage_24h ?? 0) >= 0;

  if (chartLoading || detailLoading) {
    return (
      <Card variant="glass" className="animate-fade-in" style={{ animationDelay: "300ms" }}>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <Skeleton className="h-6 w-40 mb-2" />
              <Skeleton className="h-10 w-32" />
            </div>
            <Skeleton className="h-10 w-64" />
          </div>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-80 w-full" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card variant="glass" className="animate-fade-in" style={{ animationDelay: "300ms" }}>
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {coinDetail?.image?.small && (
              <img 
                src={coinDetail.image.small} 
                alt={coinDetail.name} 
                className="w-10 h-10 rounded-full"
              />
            )}
            <div>
              <CardTitle className="flex items-center gap-2">
                {coinDetail?.name} Price Chart
                <span className="text-sm text-muted-foreground uppercase">
                  ({coinDetail?.symbol})
                </span>
              </CardTitle>
              <div className="flex items-baseline gap-3 mt-2">
                <span className="text-3xl font-bold font-mono">
                  {formatPrice(coinDetail?.market_data?.current_price?.usd ?? 0)}
                </span>
                <span className={`text-sm font-mono ${isPositive ? 'text-success' : 'text-destructive'}`}>
                  {formatPercentage(coinDetail?.market_data?.price_change_percentage_24h ?? 0)}
                </span>
              </div>
            </div>
          </div>
          <div className="flex gap-1 bg-secondary/50 rounded-lg p-1">
            {timeRanges.map((range) => (
              <button
                key={range.label}
                onClick={() => setActiveRange(range.days)}
                className={`px-3 py-1.5 text-sm rounded-md transition-all ${
                  activeRange === range.days
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={processedData}>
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
                interval="preserveStartEnd"
              />
              <YAxis
                stroke="hsl(215 20% 55%)"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `$${value >= 1000 ? `${(value / 1000).toFixed(0)}k` : value.toFixed(2)}`}
                domain={["dataMin", "dataMax"]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(222 47% 8%)",
                  border: "1px solid hsl(222 30% 16%)",
                  borderRadius: "8px",
                  fontFamily: "Space Mono, monospace",
                }}
                formatter={(value: number) => [formatPrice(value), "Price"]}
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

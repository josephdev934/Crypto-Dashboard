import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";

interface CryptoCardProps {
  name: string;
  symbol: string;
  price: string;
  change: number;
  chartData: { value: number }[];
  icon: string;
  delay?: number;
}

export const CryptoCard = ({
  name,
  symbol,
  price,
  change,
  chartData,
  icon,
  delay = 0,
}: CryptoCardProps) => {
  const isPositive = change >= 0;

  return (
    <Card
      variant="interactive"
      className="p-5 animate-fade-in group"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-2xl">
            {icon}
          </div>
          <div>
            <h3 className="font-semibold text-foreground">{name}</h3>
            <p className="text-sm text-muted-foreground uppercase">{symbol}</p>
          </div>
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-mono ${
          isPositive ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'
        }`}>
          {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {isPositive ? '+' : ''}{change.toFixed(2)}%
        </div>
      </div>

      <div className="h-16 mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id={`gradient-${symbol}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={isPositive ? "hsl(142 76% 45%)" : "hsl(0 72% 51%)"} stopOpacity={0.3} />
                <stop offset="100%" stopColor={isPositive ? "hsl(142 76% 45%)" : "hsl(0 72% 51%)"} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="value"
              stroke={isPositive ? "hsl(142 76% 45%)" : "hsl(0 72% 51%)"}
              strokeWidth={2}
              fill={`url(#gradient-${symbol})`}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <p className="text-2xl font-semibold font-mono">{price}</p>
          <p className="text-xs text-muted-foreground mt-1">Last 24h</p>
        </div>
        <button className="text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity">
          View Details →
        </button>
      </div>
    </Card>
  );
};

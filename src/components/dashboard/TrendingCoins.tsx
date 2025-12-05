import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Flame, TrendingUp, TrendingDown } from "lucide-react";

const trendingCoins = [
  { rank: 1, name: "Pepe", symbol: "PEPE", change: 45.67, icon: "🐸" },
  { rank: 2, name: "Dogwifhat", symbol: "WIF", change: 23.45, icon: "🐕" },
  { rank: 3, name: "Bonk", symbol: "BONK", change: 18.32, icon: "🦴" },
  { rank: 4, name: "Jupiter", symbol: "JUP", change: -5.67, icon: "🪐" },
  { rank: 5, name: "Render", symbol: "RNDR", change: 12.89, icon: "🎨" },
];

export const TrendingCoins = () => {
  return (
    <Card variant="glass" className="animate-fade-in" style={{ animationDelay: "400ms" }}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Flame className="w-5 h-5 text-warning" />
          Trending Now
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {trendingCoins.map((coin) => {
            const isPositive = coin.change >= 0;
            return (
              <div
                key={coin.symbol}
                className="flex items-center justify-between py-3 border-b border-border/50 last:border-0 hover:bg-secondary/30 -mx-2 px-2 rounded-lg transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="text-muted-foreground text-sm w-4">
                    #{coin.rank}
                  </span>
                  <span className="text-xl">{coin.icon}</span>
                  <div>
                    <p className="font-medium">{coin.name}</p>
                    <p className="text-xs text-muted-foreground uppercase">
                      {coin.symbol}
                    </p>
                  </div>
                </div>
                <div
                  className={`flex items-center gap-1 font-mono text-sm ${
                    isPositive ? "text-success" : "text-destructive"
                  }`}
                >
                  {isPositive ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  {isPositive ? "+" : ""}
                  {coin.change.toFixed(2)}%
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

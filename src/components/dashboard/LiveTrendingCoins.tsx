import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Flame, TrendingUp, TrendingDown } from "lucide-react";
import { useTrendingCoins } from "@/hooks/useCryptoData";
import { Skeleton } from "@/components/ui/skeleton";

export const LiveTrendingCoins = () => {
  const { data, isLoading } = useTrendingCoins();

  if (isLoading) {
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
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b border-border/50 last:border-0">
                <div className="flex items-center gap-3">
                  <Skeleton className="w-4 h-4" />
                  <Skeleton className="w-8 h-8 rounded-full" />
                  <div>
                    <Skeleton className="h-4 w-20 mb-1" />
                    <Skeleton className="h-3 w-12" />
                  </div>
                </div>
                <Skeleton className="h-4 w-16" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const trendingCoins = data?.coins?.slice(0, 7) || [];

  return (
    <Card variant="glass" className="animate-fade-in" style={{ animationDelay: "400ms" }}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Flame className="w-5 h-5 text-warning" />
          Trending Now
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-1">
          {trendingCoins.map((coin, index) => {
            const priceChange = coin.item.data?.price_change_percentage_24h?.usd ?? 0;
            const isPositive = priceChange >= 0;
            
            return (
              <Link
                key={coin.item.id}
                to={`/coin/${coin.item.id}`}
                className="flex items-center justify-between py-3 border-b border-border/50 last:border-0 hover:bg-secondary/30 -mx-2 px-2 rounded-lg transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-muted-foreground text-sm w-4">
                    #{index + 1}
                  </span>
                  <img 
                    src={coin.item.small} 
                    alt={coin.item.name}
                    className="w-8 h-8 rounded-full"
                  />
                  <div>
                    <p className="font-medium">{coin.item.name}</p>
                    <p className="text-xs text-muted-foreground uppercase">
                      {coin.item.symbol}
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
                  {priceChange.toFixed(2)}%
                </div>
              </Link>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

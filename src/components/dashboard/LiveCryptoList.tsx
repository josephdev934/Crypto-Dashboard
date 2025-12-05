import { useState } from "react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Star } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { useCoins } from "@/hooks/useCryptoData";
import { formatPrice, formatLargeNumber, formatPercentage } from "@/lib/api";
import { Skeleton } from "@/components/ui/skeleton";

export const LiveCryptoList = () => {
  const { data: coins, isLoading } = useCoins(1, 12);
  const [favorites, setFavorites] = useState<string[]>([]);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  if (isLoading) {
    return (
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">Top Cryptocurrencies</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <Card key={i} variant="interactive" className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Skeleton className="w-12 h-12 rounded-full" />
                  <div>
                    <Skeleton className="h-4 w-20 mb-1" />
                    <Skeleton className="h-3 w-12" />
                  </div>
                </div>
                <Skeleton className="h-6 w-16 rounded-full" />
              </div>
              <Skeleton className="h-16 w-full mb-4" />
              <Skeleton className="h-8 w-28" />
            </Card>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Top Cryptocurrencies</h2>
        <Link to="/markets" className="text-primary hover:text-primary/80 transition-colors text-sm">
          View All →
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {coins?.slice(0, 6).map((coin, index) => {
          const isPositive = coin.price_change_percentage_24h >= 0;
          const chartData = coin.sparkline_in_7d?.price?.slice(-24).map(value => ({ value })) || [];
          
          return (
            <Link key={coin.id} to={`/coin/${coin.id}`}>
              <Card
                variant="interactive"
                className="p-5 animate-fade-in h-full"
                style={{ animationDelay: `${100 + index * 50}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <img 
                      src={coin.image} 
                      alt={coin.name} 
                      className="w-12 h-12 rounded-full"
                    />
                    <div>
                      <h3 className="font-semibold text-foreground">{coin.name}</h3>
                      <p className="text-sm text-muted-foreground uppercase">{coin.symbol}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={(e) => toggleFavorite(coin.id, e)}
                      className="p-1 hover:bg-secondary rounded transition-colors"
                    >
                      <Star 
                        className={`w-4 h-4 ${favorites.includes(coin.id) ? 'fill-warning text-warning' : 'text-muted-foreground'}`} 
                      />
                    </button>
                    <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-mono ${
                      isPositive ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'
                    }`}>
                      {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {formatPercentage(coin.price_change_percentage_24h)}
                    </div>
                  </div>
                </div>

                <div className="h-16 mb-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id={`gradient-${coin.symbol}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={isPositive ? "hsl(142 76% 45%)" : "hsl(0 72% 51%)"} stopOpacity={0.3} />
                          <stop offset="100%" stopColor={isPositive ? "hsl(142 76% 45%)" : "hsl(0 72% 51%)"} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke={isPositive ? "hsl(142 76% 45%)" : "hsl(0 72% 51%)"}
                        strokeWidth={2}
                        fill={`url(#gradient-${coin.symbol})`}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-2xl font-semibold font-mono">{formatPrice(coin.current_price)}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Vol: {formatLargeNumber(coin.total_volume)}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground">#{coin.market_cap_rank}</span>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

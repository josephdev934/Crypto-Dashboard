import { useState } from "react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { TrendingUp, TrendingDown, Star, Search, ChevronLeft, ChevronRight } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { useCoins } from "@/hooks/useCryptoData";
import { formatPrice, formatLargeNumber, formatPercentage } from "@/lib/api";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

const Markets = () => {
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);
  const { data: coins, isLoading } = useCoins(page, 50);

  const filteredCoins = coins?.filter(coin => 
    coin.name.toLowerCase().includes(filter.toLowerCase()) ||
    coin.symbol.toLowerCase().includes(filter.toLowerCase())
  ) || [];

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Cryptocurrency Markets</h1>
          <p className="text-muted-foreground mt-1">
            Track live prices, market cap, and 24h changes
          </p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Filter coins..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="pl-10 bg-secondary/50 border-border/50"
          />
        </div>
      </div>

      <Card variant="glass" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left py-4 px-4 text-muted-foreground font-medium text-sm w-8"></th>
                <th className="text-left py-4 px-4 text-muted-foreground font-medium text-sm">#</th>
                <th className="text-left py-4 px-4 text-muted-foreground font-medium text-sm">Name</th>
                <th className="text-right py-4 px-4 text-muted-foreground font-medium text-sm">Price</th>
                <th className="text-right py-4 px-4 text-muted-foreground font-medium text-sm">24h %</th>
                <th className="text-right py-4 px-4 text-muted-foreground font-medium text-sm hidden md:table-cell">Market Cap</th>
                <th className="text-right py-4 px-4 text-muted-foreground font-medium text-sm hidden lg:table-cell">Volume (24h)</th>
                <th className="text-right py-4 px-4 text-muted-foreground font-medium text-sm hidden xl:table-cell w-32">Last 7 Days</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                [...Array(20)].map((_, i) => (
                  <tr key={i} className="border-b border-border/30">
                    <td className="py-4 px-4"><Skeleton className="w-4 h-4" /></td>
                    <td className="py-4 px-4"><Skeleton className="w-6 h-4" /></td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <Skeleton className="w-8 h-8 rounded-full" />
                        <Skeleton className="w-24 h-4" />
                      </div>
                    </td>
                    <td className="py-4 px-4 text-right"><Skeleton className="w-20 h-4 ml-auto" /></td>
                    <td className="py-4 px-4 text-right"><Skeleton className="w-16 h-4 ml-auto" /></td>
                    <td className="py-4 px-4 text-right hidden md:table-cell"><Skeleton className="w-20 h-4 ml-auto" /></td>
                    <td className="py-4 px-4 text-right hidden lg:table-cell"><Skeleton className="w-20 h-4 ml-auto" /></td>
                    <td className="py-4 px-4 hidden xl:table-cell"><Skeleton className="w-24 h-10 ml-auto" /></td>
                  </tr>
                ))
              ) : (
                filteredCoins.map((coin) => {
                  const isPositive = coin.price_change_percentage_24h >= 0;
                  const chartData = coin.sparkline_in_7d?.price?.map(value => ({ value })) || [];
                  
                  return (
                    <tr 
                      key={coin.id} 
                      className="border-b border-border/30 hover:bg-secondary/30 transition-colors"
                    >
                      <td className="py-4 px-4">
                        <button 
                          onClick={(e) => toggleFavorite(coin.id, e)}
                          className="p-1 hover:bg-secondary rounded transition-colors"
                        >
                          <Star 
                            className={`w-4 h-4 ${favorites.includes(coin.id) ? 'fill-warning text-warning' : 'text-muted-foreground'}`} 
                          />
                        </button>
                      </td>
                      <td className="py-4 px-4 text-muted-foreground">{coin.market_cap_rank}</td>
                      <td className="py-4 px-4">
                        <Link to={`/coin/${coin.id}`} className="flex items-center gap-3 hover:text-primary transition-colors">
                          <img src={coin.image} alt={coin.name} className="w-8 h-8 rounded-full" />
                          <div>
                            <p className="font-medium">{coin.name}</p>
                            <p className="text-xs text-muted-foreground uppercase">{coin.symbol}</p>
                          </div>
                        </Link>
                      </td>
                      <td className="py-4 px-4 text-right font-mono">{formatPrice(coin.current_price)}</td>
                      <td className={`py-4 px-4 text-right font-mono ${isPositive ? 'text-success' : 'text-destructive'}`}>
                        <div className="flex items-center justify-end gap-1">
                          {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                          {formatPercentage(coin.price_change_percentage_24h)}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-right font-mono hidden md:table-cell">
                        {formatLargeNumber(coin.market_cap)}
                      </td>
                      <td className="py-4 px-4 text-right font-mono hidden lg:table-cell">
                        {formatLargeNumber(coin.total_volume)}
                      </td>
                      <td className="py-4 px-4 hidden xl:table-cell">
                        <div className="h-10 w-24 ml-auto">
                          <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                              <Area
                                type="monotone"
                                dataKey="value"
                                stroke={isPositive ? "hsl(142 76% 45%)" : "hsl(0 72% 51%)"}
                                strokeWidth={1.5}
                                fill="transparent"
                              />
                            </AreaChart>
                          </ResponsiveContainer>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between p-4 border-t border-border/50">
          <p className="text-sm text-muted-foreground">
            Showing {((page - 1) * 50) + 1} - {page * 50} coins
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </Button>
            <span className="px-4 py-2 text-sm font-medium">Page {page}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage(p => p + 1)}
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>
    </main>
  );
};

export default Markets;

import { TrendingUp, TrendingDown, Activity, DollarSign, Coins, RefreshCw } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useGlobalData } from "@/hooks/useCryptoData";
import { formatLargeNumber, formatPercentage } from "@/lib/api";
import { Skeleton } from "@/components/ui/skeleton";

export const LiveMarketOverview = () => {
  const { data, isLoading, dataUpdatedAt } = useGlobalData();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i} variant="glass" className="p-5">
            <Skeleton className="h-4 w-24 mb-2" />
            <Skeleton className="h-8 w-32" />
            <Skeleton className="h-4 w-16 mt-2" />
          </Card>
        ))}
      </div>
    );
  }

  const globalData = data?.data;
  const isPositive = (globalData?.market_cap_change_percentage_24h_usd ?? 0) >= 0;

  const stats = [
    {
      label: "Total Market Cap",
      value: formatLargeNumber(globalData?.total_market_cap?.usd ?? 0),
      change: formatPercentage(globalData?.market_cap_change_percentage_24h_usd ?? 0),
      positive: isPositive,
      icon: DollarSign,
    },
    {
      label: "24h Volume",
      value: formatLargeNumber(globalData?.total_volume?.usd ?? 0),
      change: "Global",
      positive: true,
      icon: Activity,
    },
    {
      label: "BTC Dominance",
      value: `${(globalData?.market_cap_percentage?.btc ?? 0).toFixed(1)}%`,
      change: `ETH: ${(globalData?.market_cap_percentage?.eth ?? 0).toFixed(1)}%`,
      positive: true,
      icon: TrendingUp,
    },
    {
      label: "Active Coins",
      value: (globalData?.active_cryptocurrencies ?? 0).toLocaleString(),
      change: "Tracked",
      positive: true,
      icon: Coins,
    },
  ];

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <RefreshCw className="w-3 h-3 animate-spin-slow" />
          <span>Live data • Updated {new Date(dataUpdatedAt).toLocaleTimeString()}</span>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card
            key={stat.label}
            variant="glass"
            className="p-5 animate-fade-in"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm mb-1">{stat.label}</p>
                <p className="text-2xl font-semibold font-mono">{stat.value}</p>
              </div>
              <div className={`p-2 rounded-lg ${stat.positive ? 'bg-success/10' : 'bg-destructive/10'}`}>
                <stat.icon className={`w-5 h-5 ${stat.positive ? 'text-success' : 'text-destructive'}`} />
              </div>
            </div>
            <p className={`text-sm mt-2 font-mono ${stat.positive ? 'text-success' : 'text-destructive'}`}>
              {stat.change}
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
};

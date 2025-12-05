import { useParams, Link } from "react-router-dom";
import { ArrowLeft, TrendingUp, TrendingDown, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { LivePriceChart } from "@/components/dashboard/LivePriceChart";
import { useCoinDetail } from "@/hooks/useCryptoData";
import { formatPrice, formatLargeNumber, formatPercentage } from "@/lib/api";

const CoinDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { data: coin, isLoading } = useCoinDetail(id || "");

  if (isLoading) {
    return (
      <main className="container mx-auto px-4 py-8">
        <Skeleton className="h-8 w-32 mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Skeleton className="h-96 w-full rounded-lg" />
          </div>
          <div className="space-y-6">
            <Skeleton className="h-64 w-full rounded-lg" />
            <Skeleton className="h-48 w-full rounded-lg" />
          </div>
        </div>
      </main>
    );
  }

  if (!coin) {
    return (
      <main className="container mx-auto px-4 py-8">
        <p>Coin not found</p>
      </main>
    );
  }

  const isPositive = (coin.market_data?.price_change_percentage_24h ?? 0) >= 0;

  const stats = [
    { label: "Market Cap", value: formatLargeNumber(coin.market_data?.market_cap?.usd ?? 0) },
    { label: "24h Volume", value: formatLargeNumber(coin.market_data?.total_volume?.usd ?? 0) },
    { label: "24h High", value: formatPrice(coin.market_data?.high_24h?.usd ?? 0) },
    { label: "24h Low", value: formatPrice(coin.market_data?.low_24h?.usd ?? 0) },
    { label: "Circulating Supply", value: `${(coin.market_data?.circulating_supply ?? 0).toLocaleString()} ${coin.symbol?.toUpperCase()}` },
    { label: "Max Supply", value: coin.market_data?.max_supply ? `${coin.market_data.max_supply.toLocaleString()} ${coin.symbol?.toUpperCase()}` : "∞" },
    { label: "All-Time High", value: formatPrice(coin.market_data?.ath?.usd ?? 0) },
    { label: "All-Time Low", value: formatPrice(coin.market_data?.atl?.usd ?? 0) },
  ];

  const priceChanges = [
    { label: "24h", value: coin.market_data?.price_change_percentage_24h ?? 0 },
    { label: "7d", value: coin.market_data?.price_change_percentage_7d ?? 0 },
    { label: "30d", value: coin.market_data?.price_change_percentage_30d ?? 0 },
  ];

  return (
    <main className="container mx-auto px-4 py-8">
      <Link to="/markets" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" />
        Back to Markets
      </Link>

      {/* Coin Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
        <img src={coin.image?.large} alt={coin.name} className="w-16 h-16 rounded-full" />
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold">{coin.name}</h1>
            <span className="text-muted-foreground uppercase bg-secondary px-2 py-1 rounded text-sm">
              {coin.symbol}
            </span>
            <span className="text-muted-foreground bg-secondary/50 px-2 py-1 rounded text-xs">
              Rank #{coin.market_cap_rank}
            </span>
          </div>
          <div className="flex items-baseline gap-3 mt-2">
            <span className="text-4xl font-bold font-mono">
              {formatPrice(coin.market_data?.current_price?.usd ?? 0)}
            </span>
            <span className={`flex items-center gap-1 text-lg font-mono ${isPositive ? 'text-success' : 'text-destructive'}`}>
              {isPositive ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
              {formatPercentage(coin.market_data?.price_change_percentage_24h ?? 0)}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Chart */}
        <div className="lg:col-span-2 space-y-6">
          <LivePriceChart coinId={id} />

          {/* Description */}
          {coin.description?.en && (
            <Card variant="glass">
              <CardHeader>
                <CardTitle>About {coin.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div 
                  className="text-muted-foreground text-sm leading-relaxed prose prose-invert max-w-none"
                  dangerouslySetInnerHTML={{ 
                    __html: coin.description.en.split('. ').slice(0, 5).join('. ') + '.' 
                  }}
                />
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right Column - Stats */}
        <div className="space-y-6">
          {/* Price Changes */}
          <Card variant="glass">
            <CardHeader>
              <CardTitle>Price Change</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {priceChanges.map((change) => {
                  const positive = change.value >= 0;
                  return (
                    <div key={change.label} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                      <span className="text-muted-foreground">{change.label}</span>
                      <span className={`font-mono flex items-center gap-1 ${positive ? 'text-success' : 'text-destructive'}`}>
                        {positive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                        {formatPercentage(change.value)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Market Stats */}
          <Card variant="glass">
            <CardHeader>
              <CardTitle>Market Statistics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {stats.map((stat) => (
                  <div key={stat.label} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                    <span className="text-muted-foreground text-sm">{stat.label}</span>
                    <span className="font-mono text-sm">{stat.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button className="flex-1">
              Buy {coin.symbol?.toUpperCase()}
            </Button>
            <Button variant="outline" className="flex-1">
              Add to Portfolio
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default CoinDetail;

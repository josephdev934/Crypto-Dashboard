import { Header } from "@/components/dashboard/Header";
import { MarketOverview } from "@/components/dashboard/MarketOverview";
import { CryptoList } from "@/components/dashboard/CryptoList";
import { PriceChart } from "@/components/dashboard/PriceChart";
import { PortfolioWidget } from "@/components/dashboard/PortfolioWidget";
import { TrendingCoins } from "@/components/dashboard/TrendingCoins";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Market Overview Stats */}
        <section>
          <h2 className="text-2xl font-semibold mb-6">Market Overview</h2>
          <MarketOverview />
        </section>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Left Column - Chart & Crypto List */}
          <div className="xl:col-span-2 space-y-6">
            <PriceChart />
            <CryptoList />
          </div>

          {/* Right Column - Portfolio & Trending */}
          <div className="space-y-6">
            <PortfolioWidget />
            <TrendingCoins />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-12 py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          <p>© 2024 CryptoPulse. Real-time cryptocurrency data.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

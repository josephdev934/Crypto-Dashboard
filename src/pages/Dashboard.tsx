import { LiveMarketOverview } from "@/components/dashboard/LiveMarketOverview";
import { LiveCryptoList } from "@/components/dashboard/LiveCryptoList";
import { LivePriceChart } from "@/components/dashboard/LivePriceChart";
import { PortfolioWidget } from "@/components/dashboard/PortfolioWidget";
import { LiveTrendingCoins } from "@/components/dashboard/LiveTrendingCoins";

const Dashboard = () => {
  return (
    <main className="container mx-auto px-4 py-8 space-y-8">
      {/* Market Overview Stats */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Market Overview</h2>
        <LiveMarketOverview />
      </section>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Column - Chart & Crypto List */}
        <div className="xl:col-span-2 space-y-6">
          <LivePriceChart coinId="bitcoin" />
          <LiveCryptoList />
        </div>

        {/* Right Column - Portfolio & Trending */}
        <div className="space-y-6">
          <PortfolioWidget />
          <LiveTrendingCoins />
        </div>
      </div>
    </main>
  );
};

export default Dashboard;

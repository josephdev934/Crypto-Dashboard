import { CryptoCard } from "./CryptoCard";

const generateChartData = (trend: "up" | "down") => {
  const base = 50;
  return Array.from({ length: 20 }, (_, i) => ({
    value: base + (trend === "up" ? i * 2 : -i * 1.5) + Math.random() * 10 - 5,
  }));
};

const cryptos = [
  {
    name: "Bitcoin",
    symbol: "BTC",
    price: "$97,234.56",
    change: 3.24,
    icon: "₿",
    chartData: generateChartData("up"),
  },
  {
    name: "Ethereum",
    symbol: "ETH",
    price: "$3,456.78",
    change: 2.18,
    icon: "Ξ",
    chartData: generateChartData("up"),
  },
  {
    name: "Solana",
    symbol: "SOL",
    price: "$234.12",
    change: -1.45,
    icon: "◎",
    chartData: generateChartData("down"),
  },
  {
    name: "Cardano",
    symbol: "ADA",
    price: "$1.23",
    change: 5.67,
    icon: "₳",
    chartData: generateChartData("up"),
  },
  {
    name: "Ripple",
    symbol: "XRP",
    price: "$2.34",
    change: -0.89,
    icon: "✕",
    chartData: generateChartData("down"),
  },
  {
    name: "Polkadot",
    symbol: "DOT",
    price: "$8.45",
    change: 4.12,
    icon: "●",
    chartData: generateChartData("up"),
  },
];

export const CryptoList = () => {
  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Top Cryptocurrencies</h2>
        <button className="text-primary hover:text-primary/80 transition-colors text-sm">
          View All →
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {cryptos.map((crypto, index) => (
          <CryptoCard key={crypto.symbol} {...crypto} delay={100 + index * 50} />
        ))}
      </div>
    </section>
  );
};

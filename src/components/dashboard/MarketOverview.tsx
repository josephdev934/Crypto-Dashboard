import { TrendingUp, TrendingDown, Activity, DollarSign } from "lucide-react";
import { Card } from "@/components/ui/card";

const stats = [
  {
    label: "Total Market Cap",
    value: "$2.43T",
    change: "+2.34%",
    positive: true,
    icon: DollarSign,
  },
  {
    label: "24h Volume",
    value: "$89.2B",
    change: "+5.12%",
    positive: true,
    icon: Activity,
  },
  {
    label: "BTC Dominance",
    value: "51.2%",
    change: "-0.8%",
    positive: false,
    icon: TrendingDown,
  },
  {
    label: "Active Coins",
    value: "12,847",
    change: "+124",
    positive: true,
    icon: TrendingUp,
  },
];

export const MarketOverview = () => {
  return (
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
  );
};

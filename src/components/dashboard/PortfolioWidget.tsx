import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const portfolioData = [
  { name: "Bitcoin", value: 45, color: "hsl(38 92% 50%)" },
  { name: "Ethereum", value: 30, color: "hsl(270 70% 60%)" },
  { name: "Solana", value: 15, color: "hsl(190 95% 50%)" },
  { name: "Others", value: 10, color: "hsl(222 30% 30%)" },
];

const holdings = [
  { coin: "BTC", amount: "1.234", value: "$119,847.23" },
  { coin: "ETH", amount: "15.67", value: "$54,167.89" },
  { coin: "SOL", amount: "234.5", value: "$54,897.45" },
];

export const PortfolioWidget = () => {
  return (
    <Card variant="glass" className="animate-fade-in" style={{ animationDelay: "200ms" }}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Your Portfolio</span>
          <span className="text-primary font-mono text-lg">$228,912.57</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-48 mb-6">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={portfolioData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
              >
                {portfolioData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(222 47% 8%)",
                  border: "1px solid hsl(222 30% 16%)",
                  borderRadius: "8px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="flex justify-center gap-4 mb-6">
          {portfolioData.map((item) => (
            <div key={item.name} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-xs text-muted-foreground">{item.name}</span>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <h4 className="text-sm text-muted-foreground mb-2">Holdings</h4>
          {holdings.map((item) => (
            <div
              key={item.coin}
              className="flex items-center justify-between py-2 border-b border-border/50 last:border-0"
            >
              <div>
                <span className="font-medium">{item.coin}</span>
                <span className="text-muted-foreground text-sm ml-2">
                  {item.amount}
                </span>
              </div>
              <span className="font-mono text-sm">{item.value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

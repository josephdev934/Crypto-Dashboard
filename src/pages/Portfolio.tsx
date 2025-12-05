import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Trash2, TrendingUp, TrendingDown, Wallet, PieChart } from "lucide-react";
import { useCoins } from "@/hooks/useCryptoData";
import { formatPrice, formatPercentage } from "@/lib/api";
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

interface Holding {
  coinId: string;
  amount: number;
}

const COLORS = ['hsl(190 95% 50%)', 'hsl(280 95% 60%)', 'hsl(142 76% 45%)', 'hsl(45 93% 47%)', 'hsl(0 72% 51%)'];

const Portfolio = () => {
  const { data: coins } = useCoins(1, 100);
  const [holdings, setHoldings] = useState<Holding[]>([
    { coinId: "bitcoin", amount: 0.5 },
    { coinId: "ethereum", amount: 3.2 },
    { coinId: "solana", amount: 25 },
  ]);
  const [newCoin, setNewCoin] = useState("");
  const [newAmount, setNewAmount] = useState("");

  const getCoinData = (coinId: string) => coins?.find(c => c.id === coinId);

  const portfolioData = holdings.map(h => {
    const coin = getCoinData(h.coinId);
    const value = coin ? coin.current_price * h.amount : 0;
    return {
      ...h,
      coin,
      value,
      change: coin?.price_change_percentage_24h ?? 0,
    };
  }).filter(h => h.coin);

  const totalValue = portfolioData.reduce((sum, h) => sum + h.value, 0);
  const totalChange = portfolioData.reduce((sum, h) => {
    const weight = h.value / totalValue;
    return sum + (h.change * weight);
  }, 0);

  const pieData = portfolioData.map(h => ({
    name: h.coin?.symbol?.toUpperCase() || '',
    value: h.value,
    percentage: (h.value / totalValue) * 100,
  }));

  const addHolding = () => {
    if (newCoin && newAmount) {
      const coin = coins?.find(c => 
        c.id === newCoin.toLowerCase() || 
        c.symbol.toLowerCase() === newCoin.toLowerCase()
      );
      if (coin) {
        setHoldings([...holdings, { coinId: coin.id, amount: parseFloat(newAmount) }]);
        setNewCoin("");
        setNewAmount("");
      }
    }
  };

  const removeHolding = (coinId: string) => {
    setHoldings(holdings.filter(h => h.coinId !== coinId));
  };

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Portfolio Tracker</h1>
        <p className="text-muted-foreground mt-1">Track your cryptocurrency investments</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Holdings */}
        <div className="lg:col-span-2 space-y-6">
          {/* Portfolio Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card variant="glow">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-2">
                  <Wallet className="w-5 h-5 text-primary" />
                  <span className="text-muted-foreground">Total Value</span>
                </div>
                <p className="text-3xl font-bold font-mono">{formatPrice(totalValue)}</p>
              </CardContent>
            </Card>
            <Card variant="glass">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-2">
                  {totalChange >= 0 ? (
                    <TrendingUp className="w-5 h-5 text-success" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-destructive" />
                  )}
                  <span className="text-muted-foreground">24h Change</span>
                </div>
                <p className={`text-3xl font-bold font-mono ${totalChange >= 0 ? 'text-success' : 'text-destructive'}`}>
                  {formatPercentage(totalChange)}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Holdings List */}
          <Card variant="glass">
            <CardHeader>
              <CardTitle>Your Holdings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {portfolioData.map((holding) => {
                  const isPositive = holding.change >= 0;
                  return (
                    <div key={holding.coinId} className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg">
                      <div className="flex items-center gap-4">
                        <img 
                          src={holding.coin?.image} 
                          alt={holding.coin?.name}
                          className="w-10 h-10 rounded-full"
                        />
                        <div>
                          <p className="font-medium">{holding.coin?.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {holding.amount} {holding.coin?.symbol?.toUpperCase()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <p className="font-mono font-medium">{formatPrice(holding.value)}</p>
                          <p className={`text-sm font-mono ${isPositive ? 'text-success' : 'text-destructive'}`}>
                            {formatPercentage(holding.change)}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeHolding(holding.coinId)}
                          className="text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  );
                })}

                {portfolioData.length === 0 && (
                  <p className="text-center text-muted-foreground py-8">
                    No holdings yet. Add some coins below!
                  </p>
                )}
              </div>

              {/* Add Holding Form */}
              <div className="flex gap-3 mt-6 pt-6 border-t border-border/50">
                <Input
                  placeholder="Coin name or symbol"
                  value={newCoin}
                  onChange={(e) => setNewCoin(e.target.value)}
                  className="flex-1 bg-secondary/50"
                />
                <Input
                  placeholder="Amount"
                  type="number"
                  value={newAmount}
                  onChange={(e) => setNewAmount(e.target.value)}
                  className="w-32 bg-secondary/50"
                />
                <Button onClick={addHolding}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Charts */}
        <div className="space-y-6">
          {/* Allocation Chart */}
          <Card variant="glass">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="w-5 h-5 text-primary" />
                Allocation
              </CardTitle>
            </CardHeader>
            <CardContent>
              {pieData.length > 0 ? (
                <>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <RechartsPieChart>
                        <Pie
                          data={pieData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {pieData.map((_, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(222 47% 8%)",
                            border: "1px solid hsl(222 30% 16%)",
                            borderRadius: "8px",
                          }}
                          formatter={(value: number) => [formatPrice(value), "Value"]}
                        />
                      </RechartsPieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-2 mt-4">
                    {pieData.map((item, index) => (
                      <div key={item.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div 
                            className="w-3 h-3 rounded-full" 
                            style={{ backgroundColor: COLORS[index % COLORS.length] }}
                          />
                          <span className="text-sm">{item.name}</span>
                        </div>
                        <span className="text-sm font-mono">{item.percentage.toFixed(1)}%</span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  Add holdings to see allocation
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
};

export default Portfolio;

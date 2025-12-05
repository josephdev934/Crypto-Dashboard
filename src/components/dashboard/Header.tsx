import { Bell, Search, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Header = () => {
  return (
    <header className="glass sticky top-0 z-50 border-b border-border/50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <span className="font-bold text-primary-foreground text-lg">C</span>
          </div>
          <span className="text-xl font-semibold text-gradient">CryptoPulse</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="text-foreground font-medium hover:text-primary transition-colors">Dashboard</a>
          <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Markets</a>
          <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Portfolio</a>
          <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">News</a>
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
            <Search className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
          </Button>
          <Button className="hidden sm:flex gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
            <Wallet className="w-4 h-4" />
            Connect Wallet
          </Button>
        </div>
      </div>
    </header>
  );
};

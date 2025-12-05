import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useSearchCoins } from "@/hooks/useCryptoData";
import { Card } from "@/components/ui/card";

export const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const { data, isLoading } = useSearchCoins(query);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    setIsOpen(e.target.value.length > 1);
  };

  const clearSearch = () => {
    setQuery("");
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-md">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search coins..."
          value={query}
          onChange={handleSearch}
          onFocus={() => query.length > 1 && setIsOpen(true)}
          className="pl-10 pr-10 bg-secondary/50 border-border/50"
        />
        {query && (
          <button
            onClick={clearSearch}
            className="absolute right-3 top-1/2 -translate-y-1/2"
          >
            <X className="w-4 h-4 text-muted-foreground hover:text-foreground transition-colors" />
          </button>
        )}
      </div>

      {isOpen && (
        <Card 
          variant="glass" 
          className="absolute top-full mt-2 w-full z-50 max-h-80 overflow-y-auto"
        >
          {isLoading ? (
            <div className="p-4 text-center text-muted-foreground">Searching...</div>
          ) : data?.coins?.length ? (
            <div className="py-2">
              {data.coins.slice(0, 8).map((coin) => (
                <Link
                  key={coin.id}
                  to={`/coin/${coin.id}`}
                  onClick={() => {
                    setQuery("");
                    setIsOpen(false);
                  }}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-secondary/50 transition-colors"
                >
                  <img 
                    src={coin.thumb} 
                    alt={coin.name}
                    className="w-6 h-6 rounded-full"
                  />
                  <div>
                    <p className="font-medium">{coin.name}</p>
                    <p className="text-xs text-muted-foreground uppercase">{coin.symbol}</p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="p-4 text-center text-muted-foreground">No coins found</div>
          )}
        </Card>
      )}
    </div>
  );
};

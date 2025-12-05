import { useQuery } from "@tanstack/react-query";
import {
  fetchCoins,
  fetchGlobalData,
  fetchTrendingCoins,
  fetchCoinDetail,
  fetchCoinChart,
  searchCoins,
} from "@/lib/api";

export const useCoins = (page: number = 1, perPage: number = 50) => {
  return useQuery({
    queryKey: ["coins", page, perPage],
    queryFn: () => fetchCoins(page, perPage),
    refetchInterval: 30000, // Refetch every 30 seconds for real-time updates
    staleTime: 10000,
  });
};

export const useGlobalData = () => {
  return useQuery({
    queryKey: ["globalData"],
    queryFn: fetchGlobalData,
    refetchInterval: 60000, // Refetch every minute
    staleTime: 30000,
  });
};

export const useTrendingCoins = () => {
  return useQuery({
    queryKey: ["trendingCoins"],
    queryFn: fetchTrendingCoins,
    refetchInterval: 120000, // Refetch every 2 minutes
    staleTime: 60000,
  });
};

export const useCoinDetail = (id: string) => {
  return useQuery({
    queryKey: ["coinDetail", id],
    queryFn: () => fetchCoinDetail(id),
    enabled: !!id,
    refetchInterval: 30000,
    staleTime: 10000,
  });
};

export const useCoinChart = (id: string, days: number | string = 7) => {
  return useQuery({
    queryKey: ["coinChart", id, days],
    queryFn: () => fetchCoinChart(id, days),
    enabled: !!id,
    staleTime: 60000,
  });
};

export const useSearchCoins = (query: string) => {
  return useQuery({
    queryKey: ["searchCoins", query],
    queryFn: () => searchCoins(query),
    enabled: query.length > 1,
    staleTime: 300000, // Cache for 5 minutes
  });
};

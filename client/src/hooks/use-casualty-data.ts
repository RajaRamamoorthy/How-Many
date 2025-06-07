import { useQuery } from "@tanstack/react-query";
import { CasualtyData } from "@shared/schema";

export function useCasualtyData() {
  return useQuery<CasualtyData>({
    queryKey: ["/api/casualty-data"],
    staleTime: 0, // Always fresh
    refetchInterval: 10 * 60 * 1000, // 10 minutes
    retry: 5,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    refetchOnWindowFocus: true,
    refetchOnMount: true,
    refetchOnReconnect: true,
  });
}

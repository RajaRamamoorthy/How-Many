import { useQuery } from "@tanstack/react-query";
import { CasualtyData } from "@shared/schema";

export function useCasualtyData() {
  return useQuery<CasualtyData>({
    queryKey: ["/api/casualty-data"],
    staleTime: 12 * 60 * 60 * 1000, // 12 hours
    refetchInterval: 12 * 60 * 60 * 1000, // 12 hours
    retry: 5,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 10000),
    refetchOnWindowFocus: false,
    refetchOnMount: true,
  });
}

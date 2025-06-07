import { useQuery } from "@tanstack/react-query";
import { CasualtyData } from "@shared/schema";

export function useCasualtyData() {
  return useQuery<CasualtyData>({
    queryKey: ["/api/casualty-data"],
    staleTime: 0,
    refetchInterval: false,
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 5000),
    refetchOnWindowFocus: false,
    refetchOnMount: true,
    refetchOnReconnect: true,
    meta: {
      errorMessage: "Failed to fetch casualty data"
    }
  });
}

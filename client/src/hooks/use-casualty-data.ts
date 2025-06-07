import { useQuery } from "@tanstack/react-query";
import { CasualtyData } from "@shared/schema";

export function useCasualtyData() {
  return useQuery<CasualtyData>({
    queryKey: ["/api/casualty-data"],
    queryFn: async () => {
      console.log("Fetching casualty data...");
      try {
        const response = await fetch("/api/casualty-data");
        console.log("Response status:", response.status);
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        const data = await response.json();
        console.log("Received data:", data);
        return data;
      } catch (error) {
        console.error("Fetch error:", error);
        throw error;
      }
    },
    staleTime: 0,
    refetchInterval: false,
    retry: 2,
    retryDelay: 1000,
    refetchOnWindowFocus: false,
    refetchOnMount: true,
  });
}

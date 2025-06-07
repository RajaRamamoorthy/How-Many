import { useQuery } from "@tanstack/react-query";

export interface CasualtyData {
  gaza: {
    killed: {
      total: number;
      children: number;
      women: number;
    };
    injured: {
      total: number;
    };
  };
  westBank: {
    killed: {
      total: number;
    };
  };
  totalCasualties: number;
  childCasualties: number;
  lastUpdated: Date;
  source: string;
}

export function useCasualtyData() {
  return useQuery<CasualtyData>({
    queryKey: ["/api/casualty-data"],
    queryFn: async () => {
      const response = await fetch("/api/casualty-data");
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      return response.json();
    },
    staleTime: 5 * 60 * 1000,
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
}

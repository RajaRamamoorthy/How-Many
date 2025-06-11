import { useQuery } from "@tanstack/react-query";
import { CasualtyData } from "@shared/schema";

export function useCasualtyData() {
  return useQuery<CasualtyData>({
    queryKey: ["/api/casualty-data"],
    queryFn: async () => {
      console.log('Fetching casualty data...');
      try {
        const response = await fetch('/api/casualty-data', {
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
          },
          credentials: 'same-origin',
        });

        console.log('Response status:', response.status);
        console.log('Response headers:', Object.fromEntries(response.headers.entries()));

        if (!response.ok) {
          const errorText = await response.text();
          console.error('Fetch error:', response.status, errorText);
          throw new Error(`HTTP ${response.status}: ${errorText}`);
        }

        const data = await response.json();
        console.log('Successfully fetched:', data);
        return data;
      } catch (error) {
        console.error('Network error:', error);

        // Attempt direct fetch from Tech For Palestine as fallback
        try {
          console.log('Attempting direct fetch from Tech For Palestine API...');
          const directResponse = await fetch('https://data.techforpalestine.org/api/v3/summary.min.json');
          if (!directResponse.ok) {
            const text = await directResponse.text();
            throw new Error(`HTTP ${directResponse.status}: ${text}`);
          }

          const summary = await directResponse.json();
          const data: CasualtyData = {
            totalCasualties: summary.gaza.killed.total + summary.west_bank.killed.total,
            childCasualties: summary.gaza.killed.children,
            gazaKilled: summary.gaza.killed.total,
            westBankKilled: summary.west_bank.killed.total,
            gazaInjured: summary.gaza.injured.total,
            lastUpdated: new Date(summary.gaza.last_update),
            source: 'Tech For Palestine',
          };
          console.log('Direct fetch succeeded:', data);
          return data;
        } catch (fallbackError) {
          console.error('Fallback fetch failed:', fallbackError);
          throw fallbackError;
        }
      }
    },
    staleTime: 12 * 60 * 60 * 1000, // 12 hours
    refetchInterval: 12 * 60 * 60 * 1000, // 12 hours
    retry: (failureCount, error) => {
      console.log('Query retry attempt:', failureCount, error);
      return failureCount < 3;
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 10000),
    refetchOnWindowFocus: false,
    refetchOnMount: true,
    enabled: true,
  });
}

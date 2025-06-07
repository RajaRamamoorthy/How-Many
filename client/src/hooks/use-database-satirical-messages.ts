import { useState, useEffect } from "react";
import { apiRequest } from "@/lib/queryClient";

export function useDatabaseSatiricalMessages(progressLevel: number) {
  const [message, setMessage] = useState<string>("Processing incident data...");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchMessage = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(`/api/satirical-message/${Math.round(progressLevel)}`);
        const data = await response.json();
        
        if (data.message) {
          setMessage(data.message);
        }
      } catch (error) {
        console.error("Failed to fetch satirical message:", error);
        // Fallback to static messages
        setMessage(getStaticFallback(progressLevel));
      } finally {
        setIsLoading(false);
      }
    };

    fetchMessage();
  }, [progressLevel]);

  return { message, isLoading };
}

function getStaticFallback(progressLevel: number): string {
  if (progressLevel < 20) return "Starting casualty review process...";
  if (progressLevel < 40) return "Incidents being categorized as 'acceptable losses'";
  if (progressLevel < 60) return "Deaths reclassified as 'statistical anomalies'";
  if (progressLevel < 80) return "Casualties marked as 'collateral optimization'";
  return "All deaths successfully bureaucratized";
}
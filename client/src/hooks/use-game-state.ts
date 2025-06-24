import { useState, useCallback } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { v4 as uuidv4 } from "uuid";

export function useGameState(threshold: number) {
  const [counter, setCounter] = useState(0);
  const [isGameLocked, setIsGameLocked] = useState(false);
  const [sessionId] = useState(() => uuidv4());

  const logInteractionMutation = useMutation({
    mutationFn: async (data: { sessionId: string; clickCount: number; completed: boolean }) => {
      await apiRequest("POST", "/api/game-interaction", data);
    },
    onError: (error) => {
      // Silently fail - analytics are not critical
      console.warn("Failed to log interaction:", error);
    },
  });

  const incrementCounter = useCallback(() => {
    if (isGameLocked) return;

    const newCounter = counter + 1;
    setCounter(newCounter);

    // Log interaction for anonymized analytics
    logInteractionMutation.mutate({
      sessionId,
      clickCount: newCounter,
      completed: false,
    });

    // Check if threshold reached
    if (newCounter >= threshold) {
      setIsGameLocked(true);
      // Log completion
      logInteractionMutation.mutate({
        sessionId,
        clickCount: newCounter,
        completed: true,
      });
    }
  }, [counter, isGameLocked, threshold, sessionId, logInteractionMutation]);

  const resetGame = useCallback(() => {
    setCounter(0);
    setIsGameLocked(false);
  }, []);

  return {
    counter,
    isGameLocked,
    incrementCounter,
    resetGame,
    maxClicks: MAX_CLICKS,
  };
}

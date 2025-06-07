import { useState, useEffect } from "react";
import ContentWarningModal from "@/components/ContentWarningModal";
import MainInterface from "@/components/MainInterface";

// Force component refresh with timestamp
const COMPONENT_VERSION = Date.now();
import GenocideReveal from "@/components/GenocideReveal";
import FactPanel from "@/components/FactPanel";
import { useCasualtyData, type CasualtyData } from "@/hooks/use-casualty-data";
import { useGameState } from "@/hooks/use-game-state";

export default function Home() {
  const [showWarning, setShowWarning] = useState(true);
  const [showInterface, setShowInterface] = useState(false);
  const [showGenocide, setShowGenocide] = useState(false);
  const [showFactPanel, setShowFactPanel] = useState(false);
  
  // Add explicit error boundary
  const [queryError, setQueryError] = useState<string | null>(null);
  
  const { data: casualtyData, isLoading, error, isError, failureCount } = useCasualtyData();
  
  // Debug logging with more detail
  console.log("Component render - Query state:", { 
    isLoading, 
    isError, 
    error: error?.message, 
    failureCount, 
    hasData: !!casualtyData,
    dataKeys: casualtyData ? Object.keys(casualtyData) : null
  });
  
  // Check for query errors
  if (error && !queryError) {
    console.error("Query error details:", error);
    setQueryError(error.message || "Unknown error");
  }
  const { 
    counter, 
    incrementCounter, 
    isGameLocked, 
    resetGame 
  } = useGameState(casualtyData?.totalCasualties || 54607);

  const handleWarningAccept = () => {
    setShowWarning(false);
    setShowInterface(true);
  };

  const handleWarningReject = () => {
    window.close();
  };

  const handleGenocideReveal = () => {
    setShowInterface(false);
    setShowGenocide(true);
  };

  const handleShowFactPanel = () => {
    setShowGenocide(false);
    setShowFactPanel(true);
  };

  const handleCloseFactPanel = () => {
    setShowFactPanel(false);
    setShowGenocide(true);
  };

  const handleRestart = () => {
    resetGame();
    setShowFactPanel(false);
    setShowGenocide(false);
    setShowInterface(true);
  };

  // Trigger genocide reveal when threshold is reached
  useEffect(() => {
    if (isGameLocked && showInterface) {
      const timer = setTimeout(() => {
        handleGenocideReveal();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isGameLocked, showInterface]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-corporate-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-corporate-600 mx-auto mb-4"></div>
          <p className="text-corporate-600">Loading current data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-corporate-50">
        <div className="text-center max-w-md">
          <div className="text-red-600 mb-4">
            <svg className="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.728-.833-2.498 0L4.317 15.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-corporate-800 mb-2">Data Unavailable</h2>
          <p className="text-corporate-600 mb-4">Unable to fetch current casualty data. Using last known figures.</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-corporate-600 text-white px-4 py-2 rounded hover:bg-corporate-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      {showWarning && (
        <ContentWarningModal
          onAccept={handleWarningAccept}
          onReject={handleWarningReject}
        />
      )}

      {showInterface && casualtyData && (
        <MainInterface
          key={COMPONENT_VERSION}
          casualtyData={casualtyData}
          counter={counter}
          onIncrement={incrementCounter}
          isLocked={isGameLocked}
        />
      )}

      {showGenocide && (
        <GenocideReveal
          onShowFactPanel={handleShowFactPanel}
        />
      )}

      {showFactPanel && (
        <FactPanel
          onClose={handleCloseFactPanel}
          onRestart={handleRestart}
          casualtyData={casualtyData}
        />
      )}
    </>
  );
}

import { useState, useEffect } from "react";
import ContentWarningModal from "@/components/ContentWarningModal";
import MainInterface from "@/components/MainInterface";
import GenocideReveal from "@/components/GenocideReveal";
import FactPanel from "@/components/FactPanel";
import { useCasualtyData } from "@/hooks/use-casualty-data";
import { useGameState } from "@/hooks/use-game-state";

export default function Home() {
  const [showWarning, setShowWarning] = useState(true);
  const [showInterface, setShowInterface] = useState(false);
  const [showGenocide, setShowGenocide] = useState(false);
  const [showFactPanel, setShowFactPanel] = useState(false);
  
  const { data: casualtyData, isLoading, error, isError, isFetching } = useCasualtyData();
  
  console.log('Query state:', { isLoading, isError, isFetching, hasData: !!casualtyData, error });
  const { 
    counter, 
    incrementCounter, 
    isGameLocked, 
    resetGame 
  } = useGameState(casualtyData?.totalCasualties || 55917);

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

  if (isLoading && !casualtyData) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f9fafb' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ animation: 'spin 1s linear infinite', borderRadius: '50%', height: '32px', width: '32px', border: '2px solid #4b5563', borderTopColor: 'transparent', margin: '0 auto 16px' }}></div>
          <p style={{ color: '#4b5563' }}>Loading current data...</p>
          {error && (
            <p style={{ color: '#dc2626', marginTop: '8px', fontSize: '14px' }}>
              Connection issue detected. Retrying...
            </p>
          )}
        </div>
      </div>
    );
  }

  // Use fallback data if there's an error but still allow the app to function
  const effectiveCasualtyData = casualtyData || {
    totalCasualties: 55917,
    childCasualties: 18000,
    gazaKilled: 54981,
    westBankKilled: 936,
    gazaInjured: 126920,
    lastUpdated: new Date('2025-06-10'),
    source: "Tech For Palestine (cached)"
  };

  return (
    <>
      {showWarning && (
        <ContentWarningModal
          onAccept={handleWarningAccept}
          onReject={handleWarningReject}
        />
      )}

      {showInterface && (
        <MainInterface
          casualtyData={effectiveCasualtyData}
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
          casualtyData={effectiveCasualtyData}
        />
      )}
    </>
  );
}
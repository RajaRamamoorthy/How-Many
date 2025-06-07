import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { QueryClient, QueryClientProvider, useQuery, useMutation } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { getSatiricalMessage, getStageButtonText, getStageEffects } from './lib/enhanced-satirical-messages';
import { getRandomRealityFact } from './lib/satirical-messages';
import { initGA, trackMainCTA, trackDenialClick, trackContentWarning, trackRevelation, trackTooltipInteraction, trackShareButton } from './lib/analytics';
import { initPerformanceMonitoring, preloadCriticalResources } from './lib/performance';
import i18n from './lib/i18n';

// Lazy load non-critical components
const LanguageSelector = lazy(() => import('./components/LanguageSelector'));

interface TechForPalestineData {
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
  lastDailyUpdate: string;
  source: string;
  timestamp: string;
}



// Create query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 3,
      staleTime: 10 * 60 * 1000, // 10 minutes
      refetchInterval: 10 * 60 * 1000, // 10 minutes
    },
  },
});

// Fetch functions for Tech For Palestine data
async function fetchTechForPalestineData(): Promise<TechForPalestineData> {
  try {
    const response = await fetch('/api/now.json', {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      cache: 'no-cache'
    });
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    const data = await response.json();
    
    // Transform backend data to frontend interface
    return {
      gaza: {
        killed: {
          total: data.gaza.killed.total,
          children: data.gaza.killed.children,
          women: data.gaza.killed.women,
        },
        injured: {
          total: data.gaza.injured.total,
        },
      },
      westBank: {
        killed: {
          total: data.westBank.killed.total,
        },
      },
      lastDailyUpdate: data.lastDailyUpdate,
      source: data.source || 'Tech For Palestine',
      timestamp: data.timestamp,
    };
  } catch (error) {
    console.error('Failed to fetch Tech For Palestine data:', error);
    throw error;
  }
}



// Log reveal event
async function logRevealEvent(data: { 
  sessionId: string; 
  virtualCount: number; 
  gazaRealCount: number;
  westBankRealCount: number;
}) {
  const response = await fetch('/api/reveal-event', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error('Failed to log reveal event');
  }
  return response.json();
}

function ContentWarningModal({ onAccept, onReject }: { onAccept: () => void; onReject: () => void }) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">⚠ CONTENT WARNING</h2>
        </div>
        <div className="modal-content">
          <p><strong>Welcome, compliance officer.</strong></p>
          <p>Your task: decide how many Palestinian lives constitute genocide. Click until satisfied.</p>
          <p>This interactive tool addresses real-world violence and loss of life. Content includes:</p>
          <ul style={{ marginLeft: '1rem', marginBottom: '1rem' }}>
            <li>• References to casualties of war</li>
            <li>• Dark humor and satirical commentary</li>
            <li>• Discussion of genocide and human rights</li>
          </ul>
          <p><strong>Mental Health Resources:</strong><br />
          Crisis Text Line: Text HOME to 741741<br />
          National Suicide Prevention Lifeline: 988</p>
        </div>
        <div className="modal-actions">
          <button className="button primary" onClick={onAccept}>I Understand, Continue</button>
          <button className="button" onClick={onReject}>Exit</button>
        </div>
      </div>
    </div>
  );
}

function GenocideReveal({ 
  techForPalestineData, 
  onClose 
}: { 
  techForPalestineData: TechForPalestineData; 
  onClose: () => void;
}) {
  const [shareToast, setShareToast] = useState<string>('');

  const handleShare = async () => {
    const totalCasualties = techForPalestineData.gaza.killed.total + techForPalestineData.westBank.killed.total;
    const shareUrl = `${window.location.origin}/?utm_source=Share&utm_medium=genocide_reveal&utm_campaign=classification_complete&casualties=${totalCasualties}`;
    
    try {
      await navigator.clipboard.writeText(shareUrl);
      trackShareButton('clipboard', totalCasualties);
      setShareToast('URL copied to clipboard! Paste anywhere to share.');
      setTimeout(() => setShareToast(''), 3000);
    } catch (error) {
      trackShareButton('url', totalCasualties);
      setShareToast(`Failed to copy URL. Please copy manually: ${shareUrl}`);
      setTimeout(() => setShareToast(''), 5000);
    }
  };

  return (
    <div className="genocide-reveal">
      <div className="reveal-content">
        <h1 className="reveal-title">IT *IS* GENOCIDE</h1>
        <p className="reveal-text">
          The legal threshold has been exceeded. The denial protocol has failed.
        </p>
        
        <div className="reveal-article">
          <h3>UN Convention on Genocide - Article II</h3>
          <blockquote>
            "Genocide means any of the following acts committed with intent to destroy, 
            in whole <strong>or in part</strong>, a national, ethnical, racial or religious group, 
            as such: (a) Killing members of the group..."
          </blockquote>
        </div>
        
        <p className="reveal-text">
          <strong>Gaza: {techForPalestineData.gaza.killed.total.toLocaleString()} killed</strong> • 
          <strong> {techForPalestineData.gaza.killed.children.toLocaleString()} children</strong>
          <br />
          <strong>West Bank: {techForPalestineData.westBank.killed.total.toLocaleString()} killed</strong>
        </p>
        
        <p className="reveal-text" style={{ fontSize: '1rem', marginTop: '2rem' }}>
          The scale and intensity of killing in Gaza and West Bank is unprecedented.
          <br />
          International law does not require complete extermination.
        </p>
        
        <button className="reveal-button" onClick={handleShare}>
          Share if *one* was already too many
        </button>

        {shareToast && (
          <div style={{
            position: 'fixed',
            bottom: '2rem',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(255, 255, 255, 0.95)',
            color: '#333',
            padding: '1rem 1.5rem',
            borderRadius: '8px',
            fontSize: '0.9rem',
            fontWeight: '500',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            zIndex: 3000,
            maxWidth: '90vw',
            textAlign: 'center'
          }}>
            {shareToast}
          </div>
        )}
      </div>
    </div>
  );
}

function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="toast">
      <button className="toast-close" onClick={onClose}>×</button>
      <div className="toast-message">{message}</div>
    </div>
  );
}

function GenocideGauge() {
  const { t, i18n } = useTranslation();
  const [showWarning, setShowWarning] = useState(true);
  const [showReveal, setShowReveal] = useState(false);
  const [virtualCounter, setVirtualCounter] = useState(0);
  const [sessionId] = useState(() => crypto.randomUUID());
  const [toasts, setToasts] = useState<Array<{ id: string; message: string; className?: string }>>([]);

  const [buttonShattered, setButtonShattered] = useState(false);
  const [satiricalMessage, setSatiricalMessage] = useState<string>('');
  const [lastDelta, setLastDelta] = useState<number>(0);
  const [showSnackbar, setShowSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState<string>('');
  const [showFirstTimeTooltip, setShowFirstTimeTooltip] = useState(true);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const { data: techForPalestineData, isLoading, error } = useQuery({
    queryKey: ['tech-for-palestine-data'],
    queryFn: fetchTechForPalestineData,
    enabled: !showWarning,
    retry: 3,
    retryDelay: 1000,
    staleTime: 30000,
  });



  const revealMutation = useMutation({
    mutationFn: logRevealEvent,
    onError: (error) => console.warn('Failed to log reveal event:', error),
  });

  // Calculate threshold for 1% progress per click (100 clicks total)
  const totalThreshold = 100;

  // Initialize Google Analytics and performance monitoring
  useEffect(() => {
    if (!import.meta.env.VITE_GA_MEASUREMENT_ID) {
      console.warn('Missing required Google Analytics key: VITE_GA_MEASUREMENT_ID');
    } else {
      initGA();
    }
    
    // Initialize performance monitoring
    initPerformanceMonitoring();
    preloadCriticalResources();
    
    // Clear i18n cache to show updated translations
    if (typeof window !== 'undefined') {
      localStorage.removeItem('i18nextLng');
    }
  }, []);

  // Update satirical message
  useEffect(() => {
    if (!techForPalestineData) return;
    
    const updateMessage = async () => {
      try {
        const message = await getSatiricalMessage(virtualCounter, totalThreshold);
        setSatiricalMessage(message);
      } catch (error) {
        console.warn('Failed to get satirical message:', error);
      }
    };

    updateMessage();
    const interval = setInterval(updateMessage, 5000); // Update every 5 seconds
    return () => clearInterval(interval);
  }, [virtualCounter, totalThreshold, techForPalestineData]);

  // Progressive darkening effect
  useEffect(() => {
    if (!techForPalestineData) return;
    
    const progression = virtualCounter / totalThreshold;
    const darkeningLevel = Math.floor(progression * 9);
    
    // Remove all darkening classes from body
    for (let i = 1; i <= 9; i++) {
      document.body.classList.remove(`darkening-${i}`);
    }
    // Add current darkening class
    if (darkeningLevel > 0) {
      document.body.classList.add(`darkening-${darkeningLevel}`);
    }
  }, [virtualCounter, totalThreshold]);





  const addToast = (message: string, className?: string) => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, message, className }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const handleDenialClick = async () => {
    if (!techForPalestineData || buttonShattered) return;

    // Hide first-time tooltip on first click
    if (showFirstTimeTooltip) {
      setShowFirstTimeTooltip(false);
      trackTooltipInteraction('clicked');
    }

    // Single increment per click (1% progress each)
    const delta = 1;
    const newCounter = virtualCounter + delta;
    setVirtualCounter(newCounter);
    setLastDelta(delta);

    // Track main CTA button click with comprehensive data
    const buttonText = getStageButtonText(newCounter, totalThreshold, t);
    const totalCasualties = techForPalestineData.gaza.killed.total + techForPalestineData.westBank.killed.total;
    trackMainCTA(newCounter, newCounter, buttonText, totalCasualties);



    // Get stage effects for progressive mechanics
    const effects = getStageEffects(newCounter, totalThreshold);

    // Tactile feedback with button animation
    if (buttonRef.current) {
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        // Haptic-like button shrink effect
        buttonRef.current.style.transform = 'scale(0.95)';
        buttonRef.current.style.transition = 'transform 0.03s ease';
        setTimeout(() => {
          if (buttonRef.current) {
            buttonRef.current.style.transform = '';
            buttonRef.current.style.transition = '';
          }
        }, 30);
      }

      // Apply stage-specific visual effects
      if (effects.glowEffect) {
        buttonRef.current.classList.add('glow-effect');
      }
      if (effects.crackEffect) {
        buttonRef.current.classList.add('crack-effect');
      }
    }

    // Hide previous snackbar before showing new one
    if (showSnackbar) {
      setShowSnackbar(false);
      // Wait for smooth transition before showing new message
      setTimeout(() => {
        if (satiricalMessage) {
          setSnackbarMessage(satiricalMessage);
          setShowSnackbar(true);
        }
      }, 300); // Allow fade out animation
    } else {
      // Show satirical message in snackbar (persists until next click)
      if (satiricalMessage) {
        setSnackbarMessage(satiricalMessage);
        setShowSnackbar(true);
      }
    }

    // Track denial click analytics
    const progress = Math.round((newCounter / totalThreshold) * 100);
    trackDenialClick(newCounter, progress);

    // Apply progressive darkening
    document.body.className = document.body.className.replace(/darkening-\d+/g, '');
    if (effects.darkeningLevel > 0) {
      document.body.classList.add(`darkening-${effects.darkeningLevel}`);
    }

    // Check if we've reached the threshold
    if (newCounter >= totalThreshold) {
      setButtonShattered(true);
      
      // Log the reveal event
      revealMutation.mutate({
        sessionId,
        virtualCount: newCounter,
        gazaRealCount: techForPalestineData.gaza.killed.total,
        westBankRealCount: techForPalestineData.westBank.killed.total,
      });

      // Show genocide reveal after brief delay
      setTimeout(() => {
        setShowReveal(true);
      }, 1000);
    } else {
      // Show satirical message (with AI-generated content)
      try {
        const message = await getSatiricalMessage(newCounter, totalThreshold);
        const toastClass = effects.bloodRedToast ? 'toast-blood-red' : '';
        addToast(message, toastClass);
      } catch (error) {
        console.warn('Failed to get satirical message:', error);
        addToast("System processing... bureaucratic delays expected.");
      }
    }
  };

  const handleAcceptWarning = () => {
    setShowWarning(false);
  };

  const handleRejectWarning = () => {
    window.close();
  };

  const handleCloseReveal = () => {
    setShowReveal(false);
    // Reset for another round
    setVirtualCounter(0);
    setButtonShattered(false);
    sessionStorage.removeItem('genocide-gauge-counter');
    // Remove darkening classes
    for (let i = 1; i <= 9; i++) {
      document.body.classList.remove(`darkening-${i}`);
    }
  };

  if (showWarning) {
    return <ContentWarningModal onAccept={handleAcceptWarning} onReject={handleRejectWarning} />;
  }

  if (isLoading) {
    return (
      <div className="genocide-gauge" style={{ justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
            Loading live data from Tech For Palestine...
          </div>
          <div style={{ color: 'var(--blood-red)' }}>●</div>
        </div>
      </div>
    );
  }

  if (error || !techForPalestineData) {
    return (
      <div className="genocide-gauge" style={{ justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ textAlign: 'center', maxWidth: '400px' }}>
          <h2 style={{ color: 'var(--blood-red)', marginBottom: '1rem' }}>Data Unavailable</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
            Live data from Tech For Palestine temporarily unavailable.
          </p>
          <button className="button primary" onClick={() => window.location.reload()}>
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="genocide-gauge" style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        position: 'relative'
      }}>
        <header className="header">
          <p className="instructions" style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1rem', textAlign: 'center' }}>
            Your mission: re-classify mass killing as 'acceptable losses' - until you can't
          </p>
          <div style={{ 
            position: 'relative',
            width: '100%',
            textAlign: 'center'
          }}>
            <h1 className="title" style={{ margin: 0 }}>{t('title')}</h1>
            <div style={{
              position: 'absolute',
              top: '0',
              right: '0',
              zIndex: 10
            }}>
              <Suspense fallback={<div style={{ width: '40px', height: '32px' }}></div>}>
                <LanguageSelector />
              </Suspense>
            </div>
          </div>
        </header>

        <div className="main-panels" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2px',
          flex: 1
        }}>
          {/* Denial Console */}
          <div className="panel denial-console">
            <div className="panel-header">
              <h2 className="panel-title">{t('denialConsole.title')}</h2>
              <p className="panel-subtitle">{t('denialConsole.subtitle')}</p>
            </div>

            <div className="denial-counter">
              <div className="counter-label">{t('denialConsole.counter')}</div>
              <div className="big-number" style={{ 
                fontSize: '96px',
                fontWeight: '900',
                color: virtualCounter > totalThreshold * 0.8 ? 'var(--blood-red)' : 'var(--text-primary)',
                fontVariantNumeric: 'tabular-nums',
                lineHeight: '1',
                marginBottom: '0.5rem',
                position: 'relative'
              }}>
                {virtualCounter.toLocaleString()}
                {/* Animated underline progress bar */}
                <div style={{
                  position: 'absolute',
                  bottom: '-8px',
                  left: '0',
                  height: '3px',
                  backgroundColor: 'var(--blood-red)',
                  width: `${(virtualCounter / totalThreshold) * 100}%`,
                  transition: 'width 0.3s ease',
                  maxWidth: '100%'
                }} />
              </div>
              <div className="progress-detail" style={{ 
                fontSize: '1rem',
                color: 'var(--text-secondary)',
                marginBottom: '1rem'
              }}>
                {t('denialConsole.livesFormat', {
                  dismissed: Math.floor((virtualCounter / 100) * (techForPalestineData ? techForPalestineData.gaza.killed.total + techForPalestineData.westBank.killed.total : 55609)).toLocaleString(),
                  total: techForPalestineData ? (techForPalestineData.gaza.killed.total + techForPalestineData.westBank.killed.total).toLocaleString() : '55,609',
                  percent: virtualCounter.toFixed(0)
                })}
              </div>
            </div>

            <div style={{ 
              position: 'relative',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              width: '100%',
              minHeight: '80px'
            }}>
              {/* First-time user tooltip */}
              {showFirstTimeTooltip && virtualCounter === 0 && (
                <div className="first-time-tooltip" onAnimationStart={() => trackTooltipInteraction('shown')}>
                  {t('denialConsole.clickHere', 'Click here')}
                </div>
              )}
              
              <button
                ref={buttonRef}
                className={`denial-button ${buttonShattered ? 'shattered' : ''}`}
                onClick={handleDenialClick}
                disabled={buttonShattered}
                aria-live="polite"
                aria-label={`Denial button. Current count: ${virtualCounter}`}
                style={{
                  touchAction: 'manipulation',
                  userSelect: 'none',
                  WebkitTapHighlightColor: 'transparent',
                  minHeight: '44px',
                  minWidth: '44px',
                  cursor: 'pointer'
                }}
              >
                {buttonShattered ? t('denialConsole.buttons.complete') : getStageButtonText(virtualCounter, totalThreshold, t)}
              </button>

              {/* Material Design Snackbar */}
              {showSnackbar && (
                <div className="snackbar" style={{
                  position: window.innerWidth > 768 ? 'absolute' : 'absolute',
                  left: window.innerWidth > 768 ? '50%' : '1rem',
                  top: window.innerWidth > 768 ? 'calc(100% + 1rem)' : 'calc(100% + 1rem)',
                  bottom: 'auto',
                  right: window.innerWidth <= 768 ? '1rem' : 'auto',
                  transform: window.innerWidth > 768 ? 'translateX(-50%)' : 'none',
                  backgroundColor: '#323232',
                  color: 'white',
                  padding: '12px 16px',
                  borderRadius: '4px',
                  fontSize: '0.875rem',
                  maxWidth: window.innerWidth > 768 ? '400px' : 'none',
                  minWidth: window.innerWidth > 768 ? '300px' : 'auto',
                  boxShadow: '0 3px 5px -1px rgba(0,0,0,0.2), 0 6px 10px 0 rgba(0,0,0,0.14), 0 1px 18px 0 rgba(0,0,0,0.12)',
                  animation: window.innerWidth > 768 ? 'slideInDown 0.3s ease, fadeOut 0.3s ease 2.7s forwards' : 'slideInRight 0.3s ease, fadeOut 0.3s ease 2.7s forwards',
                  zIndex: 1000,
                  wordWrap: 'break-word',
                  whiteSpace: 'normal',
                  lineHeight: '1.4',
                  textAlign: 'center'
                }}>
                  {snackbarMessage}
                </div>
              )}
            </div>

            <div style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
              {t('denialConsole.progress', { percent: ((virtualCounter / totalThreshold) * 100).toFixed(2) })}
            </div>




          </div>

          {/* Reality Feed */}
          <div className="panel reality-feed">
            <div className="panel-header">
              <h2 className="panel-title">{t('realityFeed.title')}</h2>
              <p className="panel-subtitle">{t('realityFeed.subtitle')}</p>
            </div>

            <div className="casualty-stats" style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1rem',
              marginBottom: '1.5rem',
              width: '100%'
            }}>
              <div className="stat-item" style={{
                display: 'flex',
                flexDirection: 'column',
                padding: '1rem',
                background: 'var(--bg-secondary)',
                borderRadius: '8px',
                border: '1px solid var(--border)',
                minHeight: '80px',
                justifyContent: 'center'
              }}>
                <span className="stat-label" style={{
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)',
                  marginBottom: '0.5rem',
                  fontWeight: '500'
                }}>{t('realityFeed.gazaDeaths')}</span>
                <span className="stat-value" style={{
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  color: 'var(--text-primary)',
                  fontVariantNumeric: 'tabular-nums'
                }}>{techForPalestineData.gaza.killed.total.toLocaleString()}</span>
              </div>
              <div className="stat-item" style={{
                display: 'flex',
                flexDirection: 'column',
                padding: '1rem',
                background: 'var(--bg-secondary)',
                borderRadius: '8px',
                border: '1px solid var(--border)',
                minHeight: '80px',
                justifyContent: 'center'
              }}>
                <span className="stat-label" style={{
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)',
                  marginBottom: '0.5rem',
                  fontWeight: '500'
                }}>{t('realityFeed.gazaChildrenDeaths')}</span>
                <span className="stat-value children" style={{
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  color: 'var(--blood-red)',
                  fontVariantNumeric: 'tabular-nums'
                }}>{techForPalestineData.gaza.killed.children.toLocaleString()}</span>
              </div>
              <div className="stat-item" style={{
                display: 'flex',
                flexDirection: 'column',
                padding: '1rem',
                background: 'var(--bg-secondary)',
                borderRadius: '8px',
                border: '1px solid var(--border)',
                minHeight: '80px',
                justifyContent: 'center'
              }}>
                <span className="stat-label" style={{
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)',
                  marginBottom: '0.5rem',
                  fontWeight: '500'
                }}>{t('realityFeed.westBankDeaths')}</span>
                <span className="stat-value" style={{
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  color: 'var(--text-primary)',
                  fontVariantNumeric: 'tabular-nums'
                }}>{techForPalestineData.westBank.killed.total.toLocaleString()}</span>
              </div>
              <div className="stat-item" style={{
                display: 'flex',
                flexDirection: 'column',
                padding: '1rem',
                background: 'var(--bg-secondary)',
                borderRadius: '8px',
                border: '1px solid var(--border)',
                minHeight: '80px',
                justifyContent: 'center'
              }}>
                <span className="stat-label" style={{
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)',
                  marginBottom: '0.5rem',
                  fontWeight: '500'
                }}>{t('realityFeed.lastUpdated')}</span>
                <span style={{ 
                  fontSize: '0.875rem', 
                  color: 'var(--text-secondary)',
                  fontWeight: '500'
                }}>
                  {new Date(techForPalestineData.lastDailyUpdate).toLocaleDateString()}
                </span>
              </div>
            </div>


          </div>
        </div>

        {/* Footer with Tech For Palestine attribution */}
        <footer style={{ 
          background: 'var(--bg-secondary)', 
          borderTop: '1px solid var(--border)', 
          padding: '1rem 2rem',
          textAlign: 'center',
          fontSize: '0.875rem',
          color: 'var(--text-muted)'
        }}>
          Live data ©️ Tech For Palestine – <a 
            href="https://data.techforpalestine.org/" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: 'var(--blood-red)', textDecoration: 'none' }}
          >
            https://data.techforpalestine.org/
          </a>
        </footer>
      </div>



      {/* Genocide Reveal Overlay */}
      {showReveal && (
        <GenocideReveal 
          techForPalestineData={techForPalestineData} 
          onClose={handleCloseReveal} 
        />
      )}

      {/* Screen Reader Live Region */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {virtualCounter > 0 && `Counter updated to ${virtualCounter.toLocaleString()}`}
        {buttonShattered && "Classification threshold reached. System failure detected."}
      </div>
    </>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <GenocideGauge />
    </QueryClientProvider>
  );
}
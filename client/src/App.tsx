import { useState, useEffect, useRef } from 'react';
import { QueryClient, QueryClientProvider, useQuery, useMutation } from '@tanstack/react-query';
import { getSatiricalMessage, formatInfrastructureData, getStageButtonText, getStageEffects, getInfrastructureFact } from './lib/enhanced-satirical-messages';
import { getRandomRealityFact } from './lib/satirical-messages';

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

interface InfrastructureData {
  schools: number;
  hospitals: number;
  mosques: number;
  churches: number;
  homes: number;
  lastUpdated: string;
  source: string;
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

async function fetchInfrastructureData(): Promise<InfrastructureData> {
  try {
    const response = await fetch('/api/infrastructure', {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Failed to fetch infrastructure data:', error);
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
          <button className="button" onClick={onReject}>Exit</button>
          <button className="button primary" onClick={onAccept}>I Understand, Continue</button>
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
        
        <button className="reveal-button" onClick={onClose}>
          Share if *one* was already too many
        </button>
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
  const [showWarning, setShowWarning] = useState(true);
  const [showReveal, setShowReveal] = useState(false);
  const [virtualCounter, setVirtualCounter] = useState(0);
  const [sessionId] = useState(() => crypto.randomUUID());
  const [toasts, setToasts] = useState<Array<{ id: string; message: string; className?: string }>>([]);
  const [infrastructureTicker, setInfrastructureTicker] = useState<string[]>([]);
  const [buttonShattered, setButtonShattered] = useState(false);
  const [satiricalMessage, setSatiricalMessage] = useState<string>('');
  const [lastDelta, setLastDelta] = useState<number>(0);
  const [contextCard, setContextCard] = useState<string>('');
  const [showContextCard, setShowContextCard] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const { data: techForPalestineData, isLoading, error } = useQuery({
    queryKey: ['tech-for-palestine-data'],
    queryFn: fetchTechForPalestineData,
    enabled: !showWarning,
  });

  const { data: infrastructureData } = useQuery({
    queryKey: ['infrastructure-data'],
    queryFn: fetchInfrastructureData,
    enabled: !showWarning,
  });

  const revealMutation = useMutation({
    mutationFn: logRevealEvent,
    onError: (error) => console.warn('Failed to log reveal event:', error),
  });

  // Calculate threshold for 5% progress per click (20 clicks total)
  const totalThreshold = 20;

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



  // Add Gemini-powered infrastructure ticker facts periodically (limited to 3 items)
  useEffect(() => {
    if (!infrastructureData) return;
    
    const interval = setInterval(async () => {
      try {
        const newFact = await getInfrastructureFact();
        setInfrastructureTicker(prev => {
          // Check for duplicates
          if (prev.includes(newFact)) {
            return prev; // Don't add duplicate
          }
          // Keep only 3 most recent unique facts
          const updated = [newFact, ...prev].slice(0, 3);
          return updated;
        });
      } catch (error) {
        console.warn('Failed to get infrastructure fact:', error);
      }
    }, 10000); // Every 10 seconds to reduce API calls

    // Add initial fact
    getInfrastructureFact().then(fact => {
      setInfrastructureTicker([fact]);
    }).catch(error => {
      console.warn('Failed to get initial infrastructure fact:', error);
    });

    return () => clearInterval(interval);
  }, [infrastructureData]);

  const addToast = (message: string, className?: string) => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, message, className }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const handleDenialClick = async () => {
    if (!techForPalestineData || buttonShattered) return;

    // Cluster-based increments (2-25 deaths per click)
    const delta = Math.floor(Math.random() * 24) + 2;
    const newCounter = virtualCounter + delta;
    setVirtualCounter(newCounter);
    setLastDelta(delta);

    // Show context card 30% of the time
    if (Math.random() < 0.3) {
      const contextCards = [
        "A 7-year-old girl in Rafah. Loved drawing cats.",
        "Ahmed, 34, father of three. Worked at the bakery.",
        "Fatima, 19, medical student. Dreams of becoming a doctor.",
        "Omar, 8, wanted to be a football player when he grew up.",
        "Layla, 45, teacher. Devoted her life to children's education.",
        "Hassan, 62, grandfather. Known for his kindness to neighbors.",
        "Nour, 16, poet. Wrote about peace and hope.",
        "Mahmoud, 28, journalist. Documented the truth.",
        "Aisha, 12, dancer. Brought joy to her community.",
        "Yusuf, 41, carpenter. Built homes for families."
      ];
      const randomCard = contextCards[Math.floor(Math.random() * contextCards.length)];
      setContextCard(randomCard);
      setShowContextCard(true);
      setTimeout(() => setShowContextCard(false), 4000);
    }

    // Get stage effects for progressive mechanics
    const effects = getStageEffects(newCounter, totalThreshold);

    // Add visual effects based on stage
    if (buttonRef.current) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        buttonRef.current.style.opacity = '0.8';
        setTimeout(() => {
          if (buttonRef.current) buttonRef.current.style.opacity = '';
        }, 300);
      } else {
        buttonRef.current.classList.add('shake');
        setTimeout(() => {
          buttonRef.current?.classList.remove('shake');
        }, 300);
      }

      // Apply stage-specific visual effects
      if (effects.glowEffect) {
        buttonRef.current.classList.add('glow-effect');
      }
      if (effects.crackEffect) {
        buttonRef.current.classList.add('crack-effect');
      }
    }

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
      <div className="genocide-gauge">
        <header className="header">
          <p className="instructions" style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1rem', textAlign: 'center' }}>
            Click the denial button until the system admits genocide classification
          </p>
          <h1 className="title">HOW MANY?</h1>
        </header>

        <div className="main-panels">
          {/* Denial Console */}
          <div className="panel denial-console">
            <div className="panel-header">
              <h2 className="panel-title">Official Denial Console</h2>
              <p className="panel-subtitle">Classification pending review</p>
            </div>

            <div className="denial-counter">
              <div className="counter-label">Lives Ignored</div>
              <div className="counter-value" style={{ 
                color: virtualCounter > totalThreshold * 0.8 ? 'var(--blood-red)' : 'var(--text-primary)' 
              }}>
                {virtualCounter.toLocaleString()}
              </div>
              <div className="counter-unit">people you've dismissed</div>
            </div>

            <button
              ref={buttonRef}
              className={`denial-button ${buttonShattered ? 'shattered' : ''}`}
              onClick={handleDenialClick}
              disabled={buttonShattered}
              aria-live="polite"
              aria-label={`Denial button. Current count: ${virtualCounter}`}
            >
              {buttonShattered ? 'CLASSIFICATION COMPLETE' : getStageButtonText(virtualCounter, totalThreshold)}
            </button>

            <div style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
              Progress: {((virtualCounter / totalThreshold) * 100).toFixed(2)}%
              {lastDelta > 0 && (
                <div style={{ 
                  marginTop: '0.5rem', 
                  fontSize: '0.8rem', 
                  color: 'var(--blood-red)',
                  fontWeight: 'bold'
                }}>
                  +{lastDelta} lives written off
                </div>
              )}
            </div>

            {/* Context Card */}
            {showContextCard && (
              <div style={{ 
                textAlign: 'center', 
                marginTop: '1rem', 
                padding: '1rem',
                backgroundColor: 'var(--blood-red-dark)',
                border: '1px solid var(--blood-red)',
                borderRadius: '8px',
                color: 'white',
                fontSize: '0.9rem',
                fontWeight: '500',
                animation: 'fade-in 0.5s ease'
              }}>
                {contextCard}
              </div>
            )}

            {/* Satirical Lines */}
            <div style={{ 
              textAlign: 'center', 
              marginTop: '1.5rem', 
              padding: '1rem',
              backgroundColor: 'var(--panel-bg)',
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              minHeight: '60px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {satiricalMessage && (
                <p style={{ 
                  fontSize: '0.9rem', 
                  color: 'var(--text-muted)', 
                  fontStyle: 'italic',
                  margin: 0,
                  lineHeight: '1.4'
                }}>
                  "{satiricalMessage}"
                </p>
              )}
            </div>
          </div>

          {/* Reality Feed */}
          <div className="panel reality-feed">
            <div className="panel-header">
              <h2 className="panel-title">Reality Feed</h2>
              <p className="panel-subtitle">Live data from Gaza Strip & West Bank</p>
            </div>

            <div className="casualty-stats">
              <div className="stat-item">
                <span className="stat-label">Gaza Deaths</span>
                <span className="stat-value">{techForPalestineData.gaza.killed.total.toLocaleString()}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Gaza Children</span>
                <span className="stat-value children">{techForPalestineData.gaza.killed.children.toLocaleString()}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">West Bank Deaths</span>
                <span className="stat-value">{techForPalestineData.westBank.killed.total.toLocaleString()}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Last Updated</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {new Date(techForPalestineData.lastDailyUpdate).toLocaleDateString()}
                </span>
              </div>
            </div>

            <div className="infrastructure-feed">
              <h3 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                What's Been Flattened
              </h3>
              <div className="feed-ticker">
                {infrastructureTicker.map((fact, index) => (
                  <div key={index} className="ticker-item">
                    {fact}
                  </div>
                ))}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '1rem' }}>
                Data: Tech For Palestine, updated {infrastructureData?.lastUpdated}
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
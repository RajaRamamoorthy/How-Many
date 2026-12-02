import { useState, useRef, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { getSatiricalMessage, getStageButtonText, getStageEffects } from './lib/enhanced-satirical-messages';
import ErrorBoundary from './components/ErrorBoundary';
import { initGA, trackMainCTA, trackDenialClick, trackContentWarning, trackRevelation, trackTooltipInteraction, trackShareButton } from './lib/analytics';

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
    const response = await fetch('https://data.techforpalestine.org/api/v3/summary.min.json', {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
      cache: 'no-cache'
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();

    // Transform Tech For Palestine data to frontend interface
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
          total: data.west_bank.killed.total,
        },
      },
      lastDailyUpdate: data.gaza.last_update,
      source: 'Tech For Palestine',
      timestamp: data.gaza.last_update,
    };
  } catch (error) {
    console.error('Failed to fetch Tech For Palestine data:', error);
    throw error;
  }
}




function ContentWarningModal({ onAccept, onReject }: { onAccept: () => void; onReject: () => void }) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">Content warning</h2>
        </div>
        <div className="modal-content">
          {/* Sincere part first, plainly set, so the help lines are never read as part of the joke */}
          <div className="modal-sincere">
            <p>This interactive tool addresses real-world violence and loss of life. Content includes:</p>
            <ul style={{ listStyle: 'none', marginBottom: '1rem' }}>
              <li>• References to casualties of war</li>
              <li>• Dark humor and satirical commentary</li>
              <li>• Discussion of genocide and human rights</li>
            </ul>
            <p className="modal-help"><strong>Mental Health Resources:</strong><br />
            Find a free helpline in your country: <a href="https://findahelpline.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--blood-red-text)' }}>findahelpline.com</a><br />
            US: call or text 988 (988 Suicide &amp; Crisis Lifeline), or text HOME to 741741 (Crisis Text Line)</p>
          </div>
          {/* The satire starts here: an in-character briefing, set apart as an official memo */}
          <div className="modal-briefing">
            <p><strong>Welcome, compliance officer.</strong></p>
            <p>Your task: decide how many Palestinian lives constitute genocide. Click until satisfied.</p>
          </div>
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

    // Native share sheet where available, so the link travels with a sentence; otherwise copy the URL
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'How Many More?',
          text: 'How many more? An interactive piece on Gaza and the language of denial.',
          url: window.location.href,
        });
        trackShareButton('native', totalCasualties);
        return;
      } catch (error) {
        // The person closed the share sheet: do nothing. Any other failure falls through to copying.
        if (error instanceof DOMException && error.name === 'AbortError') return;
      }
    }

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

  // Share of Gaza's recorded dead who were children, from the live data
  const childrenShare = Math.round((techForPalestineData.gaza.killed.children / techForPalestineData.gaza.killed.total) * 100);
  const sourceLinkStyle = { color: 'white', textDecoration: 'underline' };

  return (
    <div className="genocide-reveal">
      <div className="reveal-content">
        <h1 className="reveal-title">IT <em>IS</em> GENOCIDE</h1>
        <p className="reveal-text reveal-lede">
          The denial protocol has failed. There was never a number that would settle it: the legal test is intent to destroy a group, not a body count.
        </p>

        <div className="reveal-article">
          <h3>UN Convention on Genocide, Article II</h3>
          <blockquote>
            "In the present Convention, genocide means any of the following acts committed
            with <strong>intent to destroy</strong>, in whole <strong>or in part</strong>, a national,
            ethnical, racial or religious group, as such: (a) Killing members of the group;
            (b) Causing serious bodily or mental harm to members of the group; (c) Deliberately
            inflicting on the group conditions of life calculated to bring about its physical
            destruction in whole or in part; (d) Imposing measures intended to prevent births
            within the group; (e) Forcibly transferring children of the group to another group."
          </blockquote>
        </div>

        <div className="reveal-text reveal-sources">
          <strong>Who has formally concluded it is genocide:</strong>
          <ul>
            <li>
              <a href="https://www.amnesty.org/en/latest/news/2024/12/amnesty-international-concludes-israel-is-committing-genocide-against-palestinians-in-gaza/" target="_blank" rel="noopener noreferrer" style={sourceLinkStyle}>Amnesty International</a>, December 2024: concluded that Israel is committing genocide against Palestinians in Gaza.
            </li>
            <li>
              <a href="https://genocidescholars.org/wp-content/uploads/2025/08/IAGS-Resolution-on-Gaza-FINAL.pdf" target="_blank" rel="noopener noreferrer" style={sourceLinkStyle}>International Association of Genocide Scholars</a>, August 2025: passed a resolution declaring that Israel's policies and actions in Gaza meet the legal definition of genocide.
            </li>
            <li>
              <a href="https://news.un.org/en/story/2025/09/1165856" target="_blank" rel="noopener noreferrer" style={sourceLinkStyle}>Independent UN Commission of Inquiry on the Occupied Palestinian Territory</a>, September 2025: found Israel responsible for genocide in Gaza, citing four of the five acts in Article II.
            </li>
          </ul>
        </div>

        <p className="reveal-text reveal-figures">
          <strong>Gaza: {techForPalestineData.gaza.killed.total.toLocaleString()} killed</strong> • 
          <strong> {techForPalestineData.gaza.killed.children.toLocaleString()} children</strong>
          <br />
          <strong>West Bank: {techForPalestineData.westBank.killed.total.toLocaleString()} killed</strong>
        </p>

        <p className="reveal-text reveal-closing">
          Children are {childrenShare}% of those killed in Gaza, per Tech For Palestine.
          <br />
          International law does not require complete extermination.
        </p>

        <div className="reveal-actions">
          <button className="reveal-button" onClick={handleShare}>
            Share if <em>one</em> was already too many
          </button>

          <button className="reveal-button secondary" onClick={onClose}>
            Start again
          </button>
        </div>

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

function GenocideGauge() {
  const { t, i18n } = useTranslation();
  const [showWarning, setShowWarning] = useState(true);
  const [showReveal, setShowReveal] = useState(false);
  const [virtualCounter, setVirtualCounter] = useState(0);

  const [buttonShattered, setButtonShattered] = useState(false);
  const [lastDelta, setLastDelta] = useState<number>(0);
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




  // Calculate threshold for 5% progress per click (20 clicks total)
  const totalThreshold = 20;

  // Initialize Google Analytics
  useEffect(() => {
    if (!import.meta.env.VITE_GA_MEASUREMENT_ID) {
      console.warn('Missing required Google Analytics key: VITE_GA_MEASUREMENT_ID');
    } else {
      initGA();
    }
  }, []);

  const handleDenialClick = async () => {
    if (!techForPalestineData || buttonShattered) return;

    // Hide first-time tooltip on first click
    if (showFirstTimeTooltip) {
      setShowFirstTimeTooltip(false);
      trackTooltipInteraction('clicked');
    }

    // Single increment per click (5% progress each)
    const delta = 1;
    const newCounter = virtualCounter + delta;
    // Message for the NEW count, set in the same batch as the counter so the snackbar never shows a stale line
    const message = await getSatiricalMessage(newCounter, totalThreshold);
    setVirtualCounter(newCounter);
    setLastDelta(delta);
    setSnackbarMessage(message);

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
      trackRevelation('view');

      // Show genocide reveal after brief delay
      setTimeout(() => {
        setShowReveal(true);
      }, 1000);
    }
  };

  const handleAcceptWarning = () => {
    setShowWarning(false);
  };

  const handleRejectWarning = () => {
    if (window.history.length <= 1) {
      window.location.href = 'about:blank';
    } else {
      window.history.back();
    }
  };

  const handleCloseReveal = () => {
    setShowReveal(false);
    // Reset for another round
    setVirtualCounter(0);
    setLastDelta(0);
    setButtonShattered(false);
    setSnackbarMessage('');
    setShowFirstTimeTooltip(true);
    // Remove stage effect classes from the button
    if (buttonRef.current) {
      buttonRef.current.classList.remove('glow-effect', 'crack-effect');
    }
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
          <div style={{ color: 'var(--blood-red-text)' }}>●</div>
        </div>
      </div>
    );
  }

  // Full-screen error only when no data has ever loaded; a failed background refetch keeps the last data
  if (!techForPalestineData) {
    return (
      <div className="genocide-gauge" style={{ justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ textAlign: 'center', maxWidth: '400px' }}>
          <h2 style={{ color: 'var(--blood-red-text)', marginBottom: '1rem' }}>Data Unavailable</h2>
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
            Your mission: re-classify mass killing as 'acceptable losses', until you can't
          </p>
          <div style={{ 
            position: 'relative',
            width: '100%',
            textAlign: 'center'
          }}>
            <h1 className="title" style={{ margin: 0 }}>{t('title')}</h1>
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
              {/* Hero: the lives figure from live data, not the click count */}
              <div className="big-number" style={{
                color: virtualCounter > totalThreshold * 0.8 ? 'var(--blood-red-text)' : 'var(--text-primary)'
              }}>
                {Math.floor((virtualCounter / totalThreshold) * (techForPalestineData.gaza.killed.total + techForPalestineData.westBank.killed.total)).toLocaleString()}
              </div>
              {/* The one progress indicator: a track under the hero, with the whole percent in the line below */}
              <div className="ledger-track" aria-hidden="true">
                <div className="ledger-fill" style={{ width: `${(virtualCounter / totalThreshold) * 100}%` }} />
              </div>
              <div className="progress-detail">
                {t('denialConsole.livesFormat', {
                  total: (techForPalestineData.gaza.killed.total + techForPalestineData.westBank.killed.total).toLocaleString(),
                  percent: Math.round((virtualCounter / totalThreshold) * 100)
                })}
              </div>
            </div>

            <div style={{ 
              position: 'relative',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              width: '100%',
              minHeight: '80px',
              marginBottom: '5rem' // room for the snackbar below, now that the old progress line is gone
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

              {/* Material Design Snackbar: keyed by count so each click remounts it and replays the animation */}
              {snackbarMessage && (
                <div key={virtualCounter} className="snackbar" style={{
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
                  // No fade-out: the line stays until the next click so it can be read
                  animation: window.innerWidth > 768 ? 'slideInDown 0.3s ease' : 'slideInRight 0.3s ease',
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




          </div>

          {/* Reality Feed */}
          <div className="panel reality-feed">
            <div className="panel-header">
              <h2 className="panel-title">{t('realityFeed.title')}</h2>
              <p className="panel-subtitle">{t('realityFeed.subtitle')}</p>
            </div>

            {/* Children killed leads; the two totals follow; the date is a footnote with the source */}
            <div className="casualty-stats">
              <div className="stat-lead">
                <span className="stat-value children">{techForPalestineData.gaza.killed.children.toLocaleString()}</span>
                <span className="stat-label">{t('realityFeed.gazaChildrenDeaths')}</span>
              </div>
              <div className="stat-pair">
                <div className="stat-item">
                  <span className="stat-value">{techForPalestineData.gaza.killed.total.toLocaleString()}</span>
                  <span className="stat-label">{t('realityFeed.gazaDeaths')}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">{techForPalestineData.westBank.killed.total.toLocaleString()}</span>
                  <span className="stat-label">{t('realityFeed.westBankDeaths')}</span>
                </div>
              </div>
              <p className="stat-footnote">
                {t('realityFeed.dataAttribution', {
                  // Date-only string: format in UTC so it does not shift a day in western time zones
                  date: new Date(techForPalestineData.lastDailyUpdate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
                })}
              </p>
            </div>

            {error && (
              <p role="status" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>
                Live data could not refresh. Showing the last figures loaded.
              </p>
            )}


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
          {t('footer.attribution')}: <a 
            href="https://data.techforpalestine.org/" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: 'var(--blood-red-text)', textDecoration: 'none' }}
          >
            data.techforpalestine.org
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
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <GenocideGauge />
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
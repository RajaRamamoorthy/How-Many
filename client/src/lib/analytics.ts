// Define the gtag function globally
declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}

// Initialize Google Analytics
export const initGA = () => {
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;

  if (!measurementId) {
    console.warn('Missing required Google Analytics key: VITE_GA_MEASUREMENT_ID');
    return;
  }

  // Add Google Analytics script to the head
  const script1 = document.createElement('script');
  script1.async = true;
  script1.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script1);

  // Initialize gtag
  const script2 = document.createElement('script');
  script2.innerHTML = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${measurementId}');
  `;
  document.head.appendChild(script2);
};

// Track page views - useful for single-page applications
export const trackPageView = (url: string) => {
  if (typeof window === 'undefined' || !window.gtag) return;
  
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;
  if (!measurementId) return;
  
  window.gtag('config', measurementId, {
    page_path: url
  });
};

// Track events
export const trackEvent = (
  action: string, 
  category?: string, 
  label?: string, 
  value?: number
) => {
  if (typeof window === 'undefined' || !window.gtag) return;
  
  window.gtag('event', action, {
    event_category: category,
    event_label: label,
    value: value,
  });
};

// Main CTA button tracking
export const trackMainCTA = (currentCount: number, progress: number, buttonText: string, totalCasualties: number) => {
  if (typeof window === 'undefined' || !window.gtag) return;
  
  window.gtag('event', 'main_cta_click', {
    event_category: 'engagement',
    event_label: 'reclassify_button',
    value: currentCount,
    progress_percentage: progress,
    denial_stage: Math.floor(progress / 10),
    button_text: buttonText,
    casualties_dismissed: Math.floor((progress / 20) * totalCasualties)
  });
  
  // Track milestone events (for 20-click system where progress = currentCount)
  const progressPercent = (progress / 20) * 100;
  if (progress === 5) trackEvent('milestone_25_percent', 'progress', 'denial_progress');
  if (progress === 10) trackEvent('milestone_50_percent', 'progress', 'denial_progress');
  if (progress === 15) trackEvent('milestone_75_percent', 'progress', 'denial_progress');
  if (progress === 18) trackEvent('milestone_90_percent', 'progress', 'denial_progress');
  if (progress === 20) trackEvent('genocide_classification_complete', 'completion', 'genocide_classification');
};

// Track denial button clicks (backwards compatibility)
export const trackDenialClick = (currentCount: number, progress: number) => {
  trackEvent('denial_click', 'engagement', 'denial_button', currentCount);
};

// Track language changes
export const trackLanguageChange = (language: string) => {
  trackEvent('language_change', 'localization', language);
};

// Track content warning interactions
export const trackContentWarning = (action: 'accept' | 'reject') => {
  trackEvent('content_warning', 'engagement', action);
};

// Track revelation interactions
export const trackRevelation = (action: 'view' | 'close') => {
  trackEvent('genocide_revelation', 'engagement', action);
};

// Share button tracking in genocide reveal screen
export const trackShareButton = (shareMethod: 'clipboard' | 'url', casualtyCount: number) => {
  if (typeof window === 'undefined' || !window.gtag) return;
  
  window.gtag('event', 'share_genocide_classification', {
    event_category: 'sharing',
    event_label: shareMethod,
    value: casualtyCount,
    completion_status: 'genocide_revealed',
    total_casualties: casualtyCount,
    share_source: 'genocide_reveal_screen'
  });
};

// First-time user tooltip interaction
export const trackTooltipInteraction = (action: 'shown' | 'clicked') => {
  if (typeof window === 'undefined' || !window.gtag) return;
  
  window.gtag('event', 'first_time_tooltip', {
    event_category: 'user_guidance',
    event_label: action
  });
};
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

// Track denial button clicks
export const trackDenialClick = (currentCount: number, progress: number) => {
  trackEvent('denial_click', 'engagement', 'denial_button', currentCount);
  
  // Track milestone events
  if (progress === 10) trackEvent('milestone_10_percent', 'progress', 'denial_progress');
  if (progress === 25) trackEvent('milestone_25_percent', 'progress', 'denial_progress');
  if (progress === 50) trackEvent('milestone_50_percent', 'progress', 'denial_progress');
  if (progress === 75) trackEvent('milestone_75_percent', 'progress', 'denial_progress');
  if (progress === 90) trackEvent('milestone_90_percent', 'progress', 'denial_progress');
  if (progress === 100) trackEvent('genocide_classification_complete', 'completion', 'genocide_classification');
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
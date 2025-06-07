// Web Vitals monitoring and performance optimization
export interface WebVitals {
  CLS: number;
  FID: number;
  FCP: number;
  LCP: number;
  TTFB: number;
}

// Monitor Core Web Vitals
export const initPerformanceMonitoring = () => {
  // Only run in production
  if (import.meta.env.MODE !== 'production') return;

  // Monitor Largest Contentful Paint (LCP)
  const observeLCP = () => {
    try {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        console.log('LCP:', lastEntry.startTime);
      });
      observer.observe({ entryTypes: ['largest-contentful-paint'] });
    } catch (e) {
      // Silently fail if not supported
    }
  };

  // Monitor First Input Delay (FID)
  const observeFID = () => {
    try {
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          console.log('FID:', entry.processingStart - entry.startTime);
        }
      });
      observer.observe({ entryTypes: ['first-input'] });
    } catch (e) {
      // Silently fail if not supported
    }
  };

  // Monitor Cumulative Layout Shift (CLS)
  const observeCLS = () => {
    try {
      let clsValue = 0;
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) {
            clsValue += entry.value;
            console.log('CLS:', clsValue);
          }
        }
      });
      observer.observe({ entryTypes: ['layout-shift'] });
    } catch (e) {
      // Silently fail if not supported
    }
  };

  // Monitor First Contentful Paint (FCP)
  const observeFCP = () => {
    try {
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.name === 'first-contentful-paint') {
            console.log('FCP:', entry.startTime);
          }
        }
      });
      observer.observe({ entryTypes: ['paint'] });
    } catch (e) {
      // Silently fail if not supported
    }
  };

  // Initialize all observers
  observeLCP();
  observeFID();
  observeCLS();
  observeFCP();
};

// Optimize images for performance
export const optimizeImage = (img: HTMLImageElement) => {
  // Add loading optimization
  img.loading = 'lazy';
  img.decoding = 'async';
  
  // Prevent layout shift by setting dimensions
  if (!img.width || !img.height) {
    img.style.aspectRatio = '1 / 1';
  }
};

// Preload critical resources
export const preloadCriticalResources = () => {
  const preloadLink = (href: string, as: string, type?: string) => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.href = href;
    link.as = as;
    if (type) link.type = type;
    document.head.appendChild(link);
  };

  // Preload critical fonts
  preloadLink('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap', 'style');
};

// Optimize button interactions for performance
export const optimizeButtonInteraction = (button: HTMLButtonElement) => {
  // Add hardware acceleration
  button.style.transform = 'translateZ(0)';
  button.style.willChange = 'transform';
  
  // Debounce rapid clicks
  let isThrottled = false;
  const originalOnClick = button.onclick;
  
  button.onclick = (event) => {
    if (isThrottled) return;
    
    isThrottled = true;
    setTimeout(() => { isThrottled = false; }, 100);
    
    if (originalOnClick) {
      originalOnClick.call(button, event);
    }
  };
};

// Reduce layout shifts by reserving space
export const preventLayoutShift = (element: HTMLElement, expectedHeight: number) => {
  element.style.minHeight = `${expectedHeight}px`;
  element.style.contain = 'layout';
};
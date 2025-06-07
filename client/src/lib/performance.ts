// Performance optimization utilities
export const initPerformanceMonitoring = () => {
  // Simple performance monitoring without TypeScript issues
  if (typeof window !== 'undefined' && 'PerformanceObserver' in window) {
    try {
      // Monitor LCP
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        if (entries.length > 0) {
          console.log('Performance entry recorded');
        }
      });
      observer.observe({ entryTypes: ['largest-contentful-paint'] });
    } catch (e) {
      // Silently fail if not supported
    }
  }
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
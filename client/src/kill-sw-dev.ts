// auto-runs in dev, removes *all* SWs for the current origin
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  // Only run in development (check for common dev indicators)
  const isDev = window.location.hostname === 'localhost' || 
                window.location.hostname.includes('repl.co') ||
                window.location.port === '3000';
                
  if (isDev) {
    navigator.serviceWorker.getRegistrations()
      .then(regs => {
        regs.forEach(r => r.unregister());
        console.log('Development: Cleared all service workers');
      })
      .catch(console.warn);
  }
}
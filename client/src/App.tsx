import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import Home from './pages/home';
import './lib/i18n';

// Force re-render with timestamp
const APP_VERSION = Date.now();

export default function App() {
  return (
    <div key={APP_VERSION}>
      <QueryClientProvider client={queryClient}>
        <Home />
      </QueryClientProvider>
    </div>
  );
}
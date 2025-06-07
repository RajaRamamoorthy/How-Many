import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Home from './pages/home';
import './lib/i18n';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 3,
      staleTime: 10 * 60 * 1000,
      refetchInterval: 10 * 60 * 1000,
    },
  },
});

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
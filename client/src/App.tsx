import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Home from './pages/home';
import './lib/i18n';

// Create a simple query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 0,
      retry: 2,
      refetchOnMount: true,
    },
  },
});

export default function App() {
  console.log("App component rendering");
  
  return (
    <QueryClientProvider client={queryClient}>
      <div>
        <Home />
      </div>
    </QueryClientProvider>
  );
}
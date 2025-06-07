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
  console.log("App rendering");
  
  return (
    <div style={{ 
      background: 'linear-gradient(to bottom, #7f1d1d, #000000)',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '24px'
    }}>
      <div style={{ textAlign: 'center' }}>
        <h1>Gaza Genocide Counter</h1>
        <p>Loading casualty data...</p>
        <div style={{ 
          background: '#dc2626',
          padding: '10px 20px',
          borderRadius: '4px',
          marginTop: '20px'
        }}>
          54,677 Deaths in Gaza
        </div>
      </div>
    </div>
  );
}
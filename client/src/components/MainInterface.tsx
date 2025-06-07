import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { BarChart3, Users, Plus, Lock, Shield, Eye, Infinity } from "lucide-react";
import { TechForPalestineData } from "@shared/schema";
import ToastNotification from "./ToastNotification";
import { useDatabaseSatiricalMessages } from "@/hooks/use-database-satirical-messages";

interface CasualtyData {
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
  totalCasualties: number;
  childCasualties: number;
  lastUpdated: Date;
  source: string;
}

interface MainInterfaceProps {
  casualtyData: CasualtyData;
  counter: number;
  onIncrement: () => void;
  isLocked: boolean;
}

export default function MainInterface({ 
  casualtyData, 
  counter, 
  onIncrement, 
  isLocked 
}: MainInterfaceProps) {
  const [toasts, setToasts] = useState<Array<{ id: string; message: string }>>([]);
  const [buttonStyle, setButtonStyle] = useState<any>({});
  const [backgroundStyle, setBackgroundStyle] = useState<any>({});

  // Use counter directly for visual progression (0-100 clicks)
  const visualProgress = Math.min(counter, 100);
  const progress = Math.min((counter / casualtyData.totalCasualties) * 100, 100);
  const { message: satiricalMessage } = useDatabaseSatiricalMessages(Math.round(progress));

  // Progressive color changes based on click count: gray → yellow → orange → red
  const getCounterColor = (clickCount: number) => {
    if (clickCount < 5) return 'text-gray-800';
    if (clickCount < 15) return 'text-yellow-500';
    if (clickCount < 30) return 'text-orange-500';
    if (clickCount < 50) return 'text-red-500';
    return 'text-red-700';
  };
  
  const getCounterGlow = (clickCount: number) => {
    if (clickCount < 10) return '';
    if (clickCount < 25) return 'drop-shadow-[0_0_8px_rgba(217,119,6,0.4)]';
    if (clickCount < 50) return 'drop-shadow-[0_0_12px_rgba(249,115,22,0.5)]';
    if (clickCount < 75) return 'drop-shadow-[0_0_16px_rgba(234,88,12,0.6)]';
    return 'drop-shadow-[0_0_20px_rgba(220,38,38,0.7)]';
  };

  const addToast = (message: string) => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, message }]);
    
    // Auto-remove toast after 4 seconds
    setTimeout(() => {
      setToasts(prev => prev.filter(toast => toast.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const handleIncrement = () => {
    if (!isLocked) {
      onIncrement();
      addToast(satiricalMessage);
    }
  };

  // Update visual progression based on counter
  useEffect(() => {
    const progression = counter / casualtyData.totalCasualties;
    
    // Button styling progression
    if (progression > 0.9) {
      setButtonStyle({
        background: 'linear-gradient(to right, #FEE2E2, #FECACA)',
        borderColor: '#DC2626',
        color: '#991B1B',
      });
    } else if (progression > 0.7) {
      setButtonStyle({
        background: 'linear-gradient(to right, #FEF3C7, #FDE68A)',
        borderColor: '#D97706',
        color: '#92400E',
      });
    } else if (progression > 0.5) {
      setButtonStyle({
        background: 'linear-gradient(to right, #FEF9C3, #FEF08A)',
        borderColor: '#CA8A04',
        color: '#A16207',
      });
    }

    // Background progression
    if (progression > 0.8) {
      setBackgroundStyle({
        background: 'linear-gradient(135deg, #FEF2F2 0%, #FEE2E2 100%)',
      });
    } else if (progression > 0.6) {
      setBackgroundStyle({
        background: 'linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%)',
      });
    }
  }, [counter, casualtyData.totalCasualties]);

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'short'
    }).format(new Date(date));
  };

  return (
    <div 
      className="min-h-screen transition-all duration-1000 font-inter" 
      style={backgroundStyle.background ? backgroundStyle : { background: 'linear-gradient(135deg, #F8F9FA 0%, #E9ECEF 100%)' }}
    >
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-corporate-200">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <BarChart3 className="w-6 h-6 text-corporate-600" />
              <div>
                <h1 className="text-2xl font-semibold text-corporate-800">Incident Assessment Dashboard</h1>
                <p className="text-sm text-corporate-600">Real-time Threshold Assessment System</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-corporate-500">Last Updated</div>
              <div className="text-sm font-mono text-corporate-700">
                {formatDate(casualtyData.lastUpdated)}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-6 py-8">
        
        {/* Statistics Cards */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-corporate-600 flex items-center justify-between">
                Total Casualties
                <BarChart3 className="w-4 h-4 text-corporate-400" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-mono font-semibold text-corporate-800">
                {casualtyData.totalCasualties.toLocaleString()}
              </div>
              <div className="text-xs text-corporate-500 mt-1">Verified reports</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-corporate-600 flex items-center justify-between">
                Children Affected
                <Users className="w-4 h-4 text-corporate-400" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-mono font-semibold text-corporate-800">
                {casualtyData.childCasualties.toLocaleString()}
              </div>
              <div className="text-xs text-corporate-500 mt-1">Under 18 years</div>
            </CardContent>
          </Card>
        </div>

        {/* Classification Interface */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-corporate-800">Classification Assessment</CardTitle>
            <p className="text-sm text-corporate-600">Interactive threshold evaluation tool</p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Current Assessment Counter */}
            <div className="text-center">
              <div className="text-sm text-corporate-600 mb-2">Current Assessment Level</div>
              <div 
                key={`counter-${counter}`}
                aria-live="polite"
                aria-label={`Counter: ${counter.toLocaleString()}`}
                style={{ 
                  fontSize: '3.75rem',
                  fontFamily: 'monospace',
                  fontWeight: 'bold',
                  marginBottom: '1rem',
                  color: counter < 5 ? '#1f2937' : counter < 15 ? '#eab308' : counter < 30 ? '#f97316' : counter < 50 ? '#ef4444' : '#b91c1c',
                  textShadow: counter >= 5 ? `0 0 ${Math.min(20, 8 + counter)}px currentColor` : 'none',
                  transition: 'all 0.5s ease-in-out',
                  transform: counter >= 5 ? `scale(${1 + counter * 0.01})` : 'scale(1)',
                  filter: counter >= 15 ? 'brightness(1.2)' : 'brightness(1)'
                }}
              >
                {counter.toLocaleString()}
              </div>
              <div className="text-xs text-corporate-400 mb-2">
                Clicks: {counter} | Color Stage: {counter < 10 ? 'Gray' : counter < 25 ? 'Yellow' : counter < 50 ? 'Orange' : counter < 75 ? 'Dark Orange' : 'Red'}
              </div>
              <div className="text-sm text-corporate-500">incidents processed</div>
            </div>

            {/* Classification Button */}
            <div className="text-center">
              <Button
                onClick={handleIncrement}
                disabled={isLocked}
                size="lg"
                className={`px-8 py-6 text-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg ${
                  isLocked 
                    ? 'opacity-50 cursor-not-allowed animate-none' 
                    : progress > 0.9 ? 'animate-pulse' : ''
                }`}
                style={buttonStyle}
              >
                {isLocked ? (
                  <>
                    <Lock className="w-5 h-5 mr-2" />
                    Classification Complete
                  </>
                ) : (
                  <>
                    <Plus className="w-5 h-5 mr-2" />
                    Not Yet Classifiable
                  </>
                )}
              </Button>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <Progress 
                value={progress} 
                className="h-2"
                aria-label={`Progress: ${progress.toFixed(1)}%`}
              />
              <div className="text-xs text-corporate-500 text-center">
                Assessment Progress: {progress.toFixed(1)}%
              </div>
            </div>

            {/* Status Messages */}
            <div className="text-center">
              <div className={`text-sm italic ${
                isLocked 
                  ? 'text-red-600 font-semibold' 
                  : progress > 0.8 
                    ? 'text-orange-600' 
                    : 'text-corporate-600'
              }`}>
                {isLocked 
                  ? "Threshold exceeded. Initiating classification protocol..." 
                  : progress > 0.8 
                    ? "System parameters approaching critical threshold..."
                    : "System awaiting sufficient data points for classification..."
                }
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Data Source */}
        <div className="mt-6 text-center">
          <div className="text-xs text-corporate-500">
            Data sourced from {casualtyData.source}
            <br />
            <span className="font-mono">Gaza_Reported_Impact_Snapshot_2025-06-04.pdf</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-corporate-200 p-4">
        <div className="max-w-4xl mx-auto text-center text-xs text-corporate-500">
          <div className="flex justify-center items-center space-x-4">
            <span className="flex items-center">
              <Shield className="w-3 h-3 mr-1" />
              Secure Connection
            </span>
            <span className="flex items-center">
              <Eye className="w-3 h-3 mr-1" />
              No Tracking
            </span>
            <span className="flex items-center">
              <Infinity className="w-3 h-3 mr-1" />
              WCAG 2.2 AA
            </span>
          </div>
          <div className="mt-2 text-xs">
            This tool demonstrates the arbitrary nature of classification thresholds when human lives are at stake.
            <br />
            Based on the 1948 Convention on the Prevention and Punishment of the Crime of Genocide.
          </div>
        </div>
      </footer>

      {/* Toast Notifications */}
      <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm">
        {toasts.map(toast => (
          <ToastNotification
            key={toast.id}
            message={toast.message}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>

      {/* Screen Reader Live Region */}
      <div 
        aria-live="polite" 
        aria-atomic="true" 
        className="sr-only"
        id="ariaLiveRegion"
      >
        {counter > 0 && `Counter updated to ${counter.toLocaleString()}`}
        {isLocked && "Interface locked. Classification threshold reached."}
      </div>
    </div>
  );
}

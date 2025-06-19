import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";
import { BarChart3, Plus, Lock, Shield, Eye, Infinity, Baby, Home } from "lucide-react";
import { CasualtyData } from "@shared/schema";
import ToastNotification from "./ToastNotification";
import { getSatiricalMessage } from "@/lib/satirical-messages";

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
  const [buttonStyle, setButtonStyle] = useState({});
  const [backgroundStyle, setBackgroundStyle] = useState({});

  const progress = Math.min((counter / casualtyData.totalCasualties) * 100, 100);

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
      const message = getSatiricalMessage(counter, casualtyData.totalCasualties);
      addToast(message);
    }
  };

  // Update visual progression based on counter
  useEffect(() => {
    const progression = counter / casualtyData.totalCasualties;
    
    // Button styling progression
    if (progression > 0.9) {
      setButtonStyle({
        background: 'radial-gradient(circle at center, #FEE2E2 0%, #FECACA 100%)',
        borderColor: '#DC2626',
        color: '#991B1B',
      });
    } else if (progression > 0.7) {
      setButtonStyle({
        background: 'radial-gradient(circle at center, #FEF3C7 0%, #FDE68A 100%)',
        borderColor: '#D97706',
        color: '#92400E',
      });
    } else if (progression > 0.5) {
      setButtonStyle({
        background: 'radial-gradient(circle at center, #FEF9C3 0%, #FEF08A 100%)',
        borderColor: '#CA8A04',
        color: '#A16207',
      });
    }

    // Background progression
    if (progression > 0.8) {
      setBackgroundStyle({
        background: 'radial-gradient(circle at center, #FEF2F2 0%, #FEE2E2 100%)',
      });
    } else if (progression > 0.6) {
      setBackgroundStyle({
        background: 'radial-gradient(circle at center, #FFFBEB 0%, #FEF3C7 100%)',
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
      style={backgroundStyle.background ? backgroundStyle : { background: 'radial-gradient(circle at center, #1f2937 0%, #111827 100%)' }}
    >
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-corporate-200">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <BarChart3 className="w-6 h-6 text-corporate-600 animate-pulse-slow" />
              <div>
                <h1 className="text-2xl font-semibold text-corporate-800">Genocide Gauge</h1>
                <p className="text-sm text-corporate-600">Live civilian loss counter</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs opacity-60">Last updated</div>
              <div className="text-sm font-mono opacity-60">
                {formatDate(casualtyData.lastUpdated)}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-6 py-8">
        
        {/* Statistics Cards */}
        <div className="hidden sm:grid grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2 p-8 shadow-sm">
              <CardTitle className="text-sm font-medium text-corporate-600 flex items-center justify-between">
                Total Casualties
                <Home className="w-4 h-4 text-corporate-400 animate-pulse-slow" />
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0">
              <div className="text-3xl font-mono font-semibold text-blood-700">
                {casualtyData.totalCasualties.toLocaleString()}
              </div>
              <div className="text-xs text-corporate-500 mt-1">Verified reports</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2 p-8 shadow-sm">
              <CardTitle className="text-sm font-medium text-corporate-600 flex items-center justify-between">
                Under 18 Lives Lost
                <Baby className="w-4 h-4 text-corporate-400 animate-pulse-slow" />
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0">
              <div className="text-3xl font-mono font-semibold text-corporate-800">
                {casualtyData.childCasualties.toLocaleString()}
              </div>
              <div className="text-xs text-corporate-500 mt-1">children</div>
            </CardContent>
          </Card>
        </div>

        <div className="sm:hidden mb-8">
          <Carousel className="w-full">
            <CarouselContent>
              <CarouselItem>
                <Card>
                  <CardHeader className="pb-2 p-8 shadow-sm">
                    <CardTitle className="text-sm font-medium text-corporate-600 flex items-center justify-between">
                      Total Casualties
                      <Home className="w-4 h-4 text-corporate-400 animate-pulse-slow" />
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-8 pt-0">
                    <div className="text-3xl font-mono font-semibold text-blood-700">
                      {casualtyData.totalCasualties.toLocaleString()}
                    </div>
                    <div className="text-xs text-corporate-500 mt-1">Verified reports</div>
                  </CardContent>
                </Card>
              </CarouselItem>
              <CarouselItem>
                <Card>
                  <CardHeader className="pb-2 p-8 shadow-sm">
                    <CardTitle className="text-sm font-medium text-corporate-600 flex items-center justify-between">
                      Under 18 Lives Lost
                      <Baby className="w-4 h-4 text-corporate-400 animate-pulse-slow" />
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-8 pt-0">
                    <div className="text-3xl font-mono font-semibold text-corporate-800">
                      {casualtyData.childCasualties.toLocaleString()}
                    </div>
                    <div className="text-xs text-corporate-500 mt-1">children</div>
                  </CardContent>
                </Card>
              </CarouselItem>
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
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
                className="text-6xl font-mono font-bold text-corporate-800 mb-4"
                aria-live="polite"
                aria-label={`Counter: ${counter.toLocaleString()}`}
              >
                {counter.toLocaleString()}
              </div>
              <div className="text-sm text-corporate-500">incidents processed</div>
            </div>

            {/* Classification Button */}
            <div className="text-center sticky bottom-4">
              <Button
                onClick={handleIncrement}
                disabled={isLocked}
                size="lg"
                className={`px-8 py-6 text-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-[0_0_10px_rgba(220,38,38,0.7)] active:animate-shake ${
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
              <div className="relative">
                <Progress
                  value={progress}
                  className="h-2"
                  aria-label={`Progress: ${progress.toFixed(1)}%`}
                />
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute left-[10%] top-0 h-2 w-px bg-corporate-400" title="Over 5,000 children killed" />
                  <div className="absolute left-1/2 top-0 h-2 w-px bg-corporate-400" />
                  <div className="absolute right-0 top-0 h-2 w-px bg-corporate-400" />
                </div>
              </div>
              <div className="text-xs text-corporate-500 text-center" title="How far denial stretches">
                Denial Meter: {progress.toFixed(1)}%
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
        <div className="mt-6 text-center text-xs text-corporate-500">
          <a
            href="https://data.techforpalestine.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Data sourced from Tech For Palestine
          </a>{" "}
          (PDF 2025-06-04)
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-corporate-200 p-4">
        <div className="max-w-4xl mx-auto text-center text-xs text-corporate-500">
          <div>
            Based on Genocide Convention Art. II; WCAG 2.2 AA; no tracking.
            <a
              href="https://www.unicef.org/emergencies"
              target="_blank"
              rel="noopener noreferrer"
              className="underline ml-2"
            >
              What can I do?
            </a>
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
        role="status"
        className="sr-only"
        id="ariaLiveRegion"
      >
        {counter > 0 && `Counter updated to ${counter.toLocaleString()}`}
        {isLocked && "Interface locked. Classification threshold reached."}
      </div>
    </div>
  );
}

import { useTranslation } from "react-i18next";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Lock, AlertTriangle, Share2, Copy } from "lucide-react";
import { useDatabaseSatiricalMessages } from "@/hooks/use-database-satirical-messages";
import { trackMainCTA, trackShareButton } from "@/lib/analytics";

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
  const { t } = useTranslation();
  const progress = Math.min((counter / casualtyData.totalCasualties) * 100, 100);
  const progressLevel = Math.floor(progress / 10);
  const { message: satiricalMessage } = useDatabaseSatiricalMessages(progressLevel);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleIncrement = () => {
    trackMainCTA(counter, progress, "Not Yet Classifiable", casualtyData.totalCasualties);
    onIncrement();
  };

  const handleShare = async () => {
    const shareText = `After reviewing ${counter} documented incidents, the pattern suggests systematic targeting. Learn more about genocide classification at ${window.location.href}`;
    
    try {
      await navigator.clipboard.writeText(shareText);
      trackShareButton('clipboard', counter);
    } catch (err) {
      trackShareButton('url', counter);
    }
  };

  // Progressive color system with direct inline styles
  const getCounterColor = () => {
    if (progress < 20) return '#ffffff'; // White
    if (progress < 40) return '#fbbf24'; // Yellow  
    if (progress < 80) return '#f97316'; // Orange
    return '#dc2626'; // Red
  };

  return (
    <div className="min-h-screen bg-corporate-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold text-corporate-900">
            Incident Classification System
          </h1>
          <p className="text-sm text-corporate-600">
            International Legal Assessment Protocol
          </p>
        </div>

        {/* Main Counter Card */}
        <Card className="border-2 border-corporate-200">
          <CardContent className="p-6 space-y-6">
            {/* Counter Display */}
            <div className="text-center">
              <div 
                className="text-6xl font-bold mb-2"
                style={{ color: getCounterColor() }}
              >
                {counter.toLocaleString()}
              </div>
              <div className="text-sm text-corporate-500">incidents processed</div>
            </div>

            {/* Enhanced Classification Button */}
            <div className="text-center mb-4">
              <Button
                onClick={handleIncrement}
                disabled={isLocked}
                style={{
                  background: isLocked 
                    ? '#9ca3af' 
                    : 'linear-gradient(135deg, #374151 0%, #1f2937 100%)',
                  color: isLocked ? '#4b5563' : '#ffffff',
                  border: isLocked ? '2px solid #6b7280' : '2px solid #111827',
                  padding: '1rem 2rem',
                  fontSize: '1.125rem',
                  fontWeight: 'bold',
                  borderRadius: '0.5rem',
                  boxShadow: isLocked 
                    ? 'none' 
                    : '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                  transition: 'all 0.3s ease',
                  cursor: isLocked ? 'not-allowed' : 'pointer',
                  opacity: isLocked ? 0.5 : 1,
                  transform: 'scale(1)',
                }}
                onMouseEnter={(e) => {
                  if (!isLocked) {
                    e.currentTarget.style.transform = 'scale(1.05)';
                    e.currentTarget.style.background = 'linear-gradient(135deg, #1f2937 0%, #111827 100%)';
                    e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isLocked) {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.background = 'linear-gradient(135deg, #374151 0%, #1f2937 100%)';
                    e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)';
                  }
                }}
                className={progress > 0.9 ? 'animate-pulse' : ''}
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

            {/* Satirical Message - Positioned directly below button */}
            {satiricalMessage && (
              <div className="text-center mb-4">
                <div 
                  style={{
                    backgroundColor: '#fefce8',
                    borderLeft: '4px solid #facc15',
                    padding: '0.75rem',
                    margin: '0 auto',
                    maxWidth: '28rem',
                    borderRadius: '0.375rem',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                  }}
                >
                  <p style={{ 
                    fontSize: '0.875rem', 
                    color: '#a16207', 
                    fontStyle: 'italic',
                    margin: 0,
                    lineHeight: '1.25'
                  }}>
                    {satiricalMessage}
                  </p>
                </div>
              </div>
            )}

            {/* Progress Bar - No percentage text */}
            <div>
              <Progress 
                value={progress} 
                className="h-2"
                aria-label={`Progress: ${progress.toFixed(1)}%`}
              />
            </div>

            {/* Status Messages */}
            <div className="text-center">
              <div className={`text-sm italic ${
                progress > 90 
                  ? 'text-red-600 animate-pulse' 
                  : progress > 70 
                    ? 'text-orange-600' 
                    : 'text-corporate-600'
              }`}>
                {progress > 90 && "Critical threshold approaching"}
                {progress > 70 && progress <= 90 && "Pattern analysis indicates systematic targeting"}
                {progress > 40 && progress <= 70 && "Concerning patterns emerging in data"}
                {progress > 20 && progress <= 40 && "Initial assessment underway"}
                {progress <= 20 && "Preliminary data collection phase"}
              </div>
            </div>

            {/* Data Summary */}
            <div className="text-xs text-corporate-500 border-t pt-4 space-y-1">
              <div>Total Gaza casualties: {casualtyData.gaza.killed.total.toLocaleString()}</div>
              <div>Children: {casualtyData.gaza.killed.children.toLocaleString()}</div>
              <div>West Bank: {casualtyData.westBank.killed.total.toLocaleString()}</div>
              <div>Last updated: {formatDate(casualtyData.lastUpdated)}</div>
              <div className="flex items-center justify-between pt-2">
                <span>Source: {casualtyData.source}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleShare}
                  className="h-6 px-2 text-xs"
                >
                  <Share2 className="w-3 h-3 mr-1" />
                  Share
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Warning Notice */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
          <div className="flex items-start space-x-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
            <div className="text-xs text-amber-800">
              <div className="font-medium mb-1">Legal Classification Protocol</div>
              <div>
                This system analyzes documented incidents using international legal frameworks. 
                Classifications are based on established patterns and legal precedents.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
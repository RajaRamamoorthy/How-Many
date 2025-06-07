import { useState, useEffect } from "react";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Lock, AlertTriangle, Share2 } from "lucide-react";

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

interface UpdatedMainInterfaceProps {
  casualtyData: CasualtyData;
  counter: number;
  onIncrement: () => void;
  isLocked: boolean;
}

export default function UpdatedMainInterface({ 
  casualtyData, 
  counter, 
  onIncrement, 
  isLocked 
}: UpdatedMainInterfaceProps) {
  const [satiricalMessage, setSatiricalMessage] = useState<string>("");
  const progress = Math.min((counter / casualtyData.totalCasualties) * 100, 100);

  useEffect(() => {
    const messages = [
      "This data requires careful legal review",
      "International observers note concerning patterns",
      "Legal classification protocols are being applied",
      "The evidence continues to accumulate",
      "Pattern recognition algorithms detect systematic targeting"
    ];
    setSatiricalMessage(messages[Math.floor(Math.random() * messages.length)]);
  }, [counter]);

  const getCounterColor = () => {
    if (progress < 20) return '#ffffff';
    if (progress < 40) return '#fbbf24'; 
    if (progress < 80) return '#f97316';
    return '#dc2626';
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div 
      style={{
        minHeight: '100vh',
        backgroundColor: '#f8fafc',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem'
      }}
    >
      <div style={{ width: '100%', maxWidth: '28rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1e293b', marginBottom: '0.5rem' }}>
            Incident Classification System
          </h1>
          <p style={{ fontSize: '0.875rem', color: '#64748b' }}>
            International Legal Assessment Protocol
          </p>
        </div>

        {/* Main Card */}
        <div 
          style={{
            backgroundColor: 'white',
            border: '2px solid #e2e8f0',
            borderRadius: '0.5rem',
            padding: '1.5rem',
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
          }}
        >
          
          {/* Counter Display */}
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <div 
              style={{
                fontSize: '3.75rem',
                fontWeight: 'bold',
                marginBottom: '0.5rem',
                color: getCounterColor()
              }}
            >
              {counter.toLocaleString()}
            </div>
            <div style={{ fontSize: '0.875rem', color: '#64748b' }}>
              incidents processed
            </div>
          </div>

          {/* ENHANCED BUTTON WITH INLINE STYLES */}
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <button
              onClick={onIncrement}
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
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                margin: '0 auto'
              }}
              onMouseEnter={(e) => {
                if (!isLocked) {
                  e.currentTarget.style.transform = 'scale(1.02)';
                  e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isLocked) {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)';
                }
              }}
            >
              {isLocked ? (
                <>
                  <Lock style={{ width: '1.25rem', height: '1.25rem' }} />
                  Classification Complete
                </>
              ) : (
                <>
                  <Plus style={{ width: '1.25rem', height: '1.25rem' }} />
                  Not Yet Classifiable
                </>
              )}
            </button>
          </div>

          {/* SATIRICAL MESSAGE POSITIONED BELOW BUTTON */}
          {satiricalMessage && (
            <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
              <div 
                style={{
                  backgroundColor: '#fefce8',
                  borderLeft: '4px solid #facc15',
                  padding: '0.75rem',
                  margin: '0 auto',
                  maxWidth: '24rem',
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

          {/* PROGRESS BAR WITHOUT PERCENTAGE TEXT */}
          <div style={{ marginBottom: '1rem' }}>
            <div 
              style={{
                width: '100%',
                height: '0.5rem',
                backgroundColor: '#e2e8f0',
                borderRadius: '9999px',
                overflow: 'hidden'
              }}
            >
              <div 
                style={{
                  width: `${progress}%`,
                  height: '100%',
                  backgroundColor: '#3b82f6',
                  transition: 'width 0.3s ease',
                  borderRadius: '9999px'
                }}
              />
            </div>
          </div>

          {/* Status Messages */}
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <div style={{ 
              fontSize: '0.875rem', 
              fontStyle: 'italic',
              color: progress > 90 ? '#dc2626' : progress > 70 ? '#f97316' : '#64748b'
            }}>
              {progress > 90 && "Critical threshold approaching"}
              {progress > 70 && progress <= 90 && "Pattern analysis indicates systematic targeting"}
              {progress > 40 && progress <= 70 && "Concerning patterns emerging in data"}
              {progress > 20 && progress <= 40 && "Initial assessment underway"}
              {progress <= 20 && "Preliminary data collection phase"}
            </div>
          </div>

          {/* Data Summary */}
          <div style={{ 
            fontSize: '0.75rem', 
            color: '#64748b', 
            borderTop: '1px solid #e2e8f0', 
            paddingTop: '1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.25rem'
          }}>
            <div>Total Gaza casualties: {casualtyData.gaza.killed.total.toLocaleString()}</div>
            <div>Children: {casualtyData.gaza.killed.children.toLocaleString()}</div>
            <div>West Bank: {casualtyData.westBank.killed.total.toLocaleString()}</div>
            <div>Last updated: {formatDate(casualtyData.lastUpdated)}</div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.5rem' }}>
              <span>Source: {casualtyData.source}</span>
              <button
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#64748b',
                  fontSize: '0.75rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem'
                }}
              >
                <Share2 style={{ width: '0.75rem', height: '0.75rem' }} />
                Share
              </button>
            </div>
          </div>
        </div>

        {/* Warning Notice */}
        <div style={{
          backgroundColor: '#fef3c7',
          border: '1px solid #fbbf24',
          borderRadius: '0.5rem',
          padding: '0.75rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
            <AlertTriangle style={{ width: '1rem', height: '1rem', color: '#f59e0b', marginTop: '0.125rem', flexShrink: 0 }} />
            <div style={{ fontSize: '0.75rem', color: '#92400e' }}>
              <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Legal Classification Protocol</div>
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
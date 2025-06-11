import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Button } from '@/components/ui/button';

interface PressHoldBarProps {
  fatalityTotal: number;
  onRevealGenocide: () => void;
}

export default function PressHoldBar({ fatalityTotal, onRevealGenocide }: PressHoldBarProps) {
  const [counter, setCounter] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastVibrateRef = useRef(0);

  const startIncrement = useCallback(() => {
    if (counter >= fatalityTotal) return;
    
    setIsHolding(true);
    
    // Start incrementing after 100ms delay
    timeoutRef.current = setTimeout(() => {
      intervalRef.current = setInterval(() => {
        setCounter(prev => {
          const newCount = prev + Math.floor(Math.random() * 7) + 1; // 1-7 deaths per increment
          
          // Vibration feedback at thousand milestones
          if (navigator.vibrate && Math.floor(newCount / 1000) > Math.floor(prev / 1000)) {
            const milestone = Math.floor(newCount / 1000);
            if (milestone !== lastVibrateRef.current) {
              navigator.vibrate([200, 100, 200]);
              lastVibrateRef.current = milestone;
            }
          }
          
          // Check if we've reached the total
          if (newCount >= fatalityTotal) {
            onRevealGenocide();
            return fatalityTotal;
          }
          
          return newCount;
        });
      }, 80); // Increment every 80ms
    }, 100);
  }, [counter, fatalityTotal, onRevealGenocide]);

  const stopIncrement = useCallback(() => {
    setIsHolding(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  // Global keyboard event handlers
  const handleGlobalKeyDown = (e: KeyboardEvent) => {
    if (e.code === 'Space' && !isHolding) {
      e.preventDefault();
      startIncrement();
    }
  };

  const handleGlobalKeyUp = (e: KeyboardEvent) => {
    if (e.code === 'Space') {
      e.preventDefault();
      stopIncrement();
    }
  };

  // Add global keyboard listeners
  React.useEffect(() => {
    document.addEventListener('keydown', handleGlobalKeyDown);
    document.addEventListener('keyup', handleGlobalKeyUp);
    
    return () => {
      document.removeEventListener('keydown', handleGlobalKeyDown);
      document.removeEventListener('keyup', handleGlobalKeyUp);
      stopIncrement();
    };
  }, [handleGlobalKeyDown, handleGlobalKeyUp, stopIncrement]);

  const progress = (counter / fatalityTotal) * 100;
  
  // Visual darkening effect based on progress
  const darkenFactor = Math.min(progress / 100, 0.8);
  const backgroundColor = `rgba(17, 17, 17, ${0.1 + darkenFactor * 0.7})`;

  return (
    <div className="w-full max-w-2xl mx-auto p-6" style={{ backgroundColor }}>
      {/* Death Counter Display */}
      <div className="text-center mb-6">
        <div className="text-6xl font-mono font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
          {counter.toLocaleString()}
        </div>
        <div className="text-sm" style={{ color: 'var(--text-muted)' }}>
          / {fatalityTotal.toLocaleString()} total casualties
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-700 rounded-full h-2 mb-6">
        <div 
          className="bg-red-600 h-2 rounded-full transition-all duration-200"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>

      {/* Press and Hold Button */}
      <div className="text-center">
        <Button
          className={`w-full max-w-md h-16 text-xl font-semibold transition-all duration-200 ${
            isHolding 
              ? 'bg-red-700 border-red-600 scale-95' 
              : 'bg-red-600 hover:bg-red-700 border-red-500'
          } ${counter >= fatalityTotal ? 'opacity-50 cursor-not-allowed' : ''}`}
          onMouseDown={startIncrement}
          onMouseUp={stopIncrement}
          onMouseLeave={stopIncrement}
          onTouchStart={startIncrement}
          onTouchEnd={stopIncrement}
          disabled={counter >= fatalityTotal}
          style={{ 
            color: 'white',
            borderWidth: '2px',
            borderStyle: 'solid'
          }}
        >
          {counter >= fatalityTotal 
            ? 'Genocide Threshold Reached'
            : isHolding 
              ? 'Incrementing Deaths...'
              : 'Hold to Increment Death Count'
          }
        </Button>
        
        <div className="mt-3 text-sm" style={{ color: 'var(--text-muted)' }}>
          Hold button or spacebar to increment deaths
        </div>
      </div>

      {/* Milestone Messages */}
      {counter > 0 && (
        <div className="mt-6 text-center">
          <div className="text-sm italic" style={{ color: 'var(--text-secondary)' }}>
            {counter >= fatalityTotal 
              ? "Classification threshold exceeded. Initiating genocide protocol..."
              : progress > 80 
                ? "System parameters approaching critical threshold..."
                : "Each increment represents real human lives lost..."
            }
          </div>
        </div>
      )}
    </div>
  );
}
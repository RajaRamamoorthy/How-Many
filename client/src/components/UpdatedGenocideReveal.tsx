import { ExternalLink, FileText, AlertTriangle } from "lucide-react";

interface UpdatedGenocideRevealProps {
  onShowFactPanel: () => void;
}

export default function UpdatedGenocideReveal({ onShowFactPanel }: UpdatedGenocideRevealProps) {
  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: '#7f1d1d',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        zIndex: 50,
        padding: '1rem',
        paddingTop: '2rem',
        overflow: 'auto'
      }}
    >
      <div style={{ textAlign: 'center', maxWidth: '32rem', width: '100%' }}>
        
        {/* COMPACT MAIN TITLE */}
        <div 
          style={{
            fontSize: '2.5rem',
            fontWeight: 'bold',
            color: 'white',
            marginBottom: '0.75rem',
            animation: 'pulse 2s infinite',
            textShadow: '0 0 20px rgba(255,255,255,0.5)',
            lineHeight: '1.1'
          }}
        >
          IT *IS* GENOCIDE
        </div>
        
        {/* SUBTITLE */}
        <div 
          style={{
            fontSize: '0.875rem',
            color: 'white',
            marginBottom: '1.5rem',
            opacity: 0.9
          }}
        >
          The legal threshold has been exceeded. The denial protocol has failed.
        </div>
        
        {/* COMPACT CONTENT CARD */}
        <div 
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            margin: '0 auto 1rem',
            borderRadius: '0.5rem',
            padding: '1rem'
          }}
        >
          <div 
            style={{
              fontSize: '0.875rem',
              color: 'white',
              lineHeight: '1.4',
              marginBottom: '1rem'
            }}
          >
            Based on documented evidence and international legal standards, 
            the systematic patterns observed meet the criteria established 
            under Article II of the Genocide Convention.
          </div>
          
          {/* COMPACT KEY POINTS */}
          <div 
            style={{
              textAlign: 'left',
              fontSize: '0.75rem',
              color: 'rgba(255, 255, 255, 0.9)',
              marginBottom: '1rem'
            }}
          >
            <div style={{ marginBottom: '0.25rem' }}>• Systematic targeting of civilian population</div>
            <div style={{ marginBottom: '0.25rem' }}>• Deliberate destruction of life-sustaining infrastructure</div>
            <div style={{ marginBottom: '0.25rem' }}>• Documented intent to destroy group "in whole or in part"</div>
            <div>• Pattern consistent with genocidal acts under international law</div>
          </div>
          
          {/* COMPACT ACTION BUTTONS */}
          <div 
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem'
            }}
          >
            <button
              onClick={onShowFactPanel}
              style={{
                backgroundColor: 'white',
                color: '#7f1d1d',
                border: 'none',
                padding: '0.5rem 1rem',
                fontSize: '0.875rem',
                fontWeight: '600',
                borderRadius: '0.375rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}
            >
              <FileText style={{ width: '1rem', height: '1rem' }} />
              View Documentation
            </button>
            
            <button
              onClick={() => window.open('https://www.icj-cij.org/case/192', '_blank')}
              style={{
                color: 'white',
                backgroundColor: 'transparent',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                padding: '0.5rem 1rem',
                fontSize: '0.75rem',
                borderRadius: '0.375rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}
            >
              <ExternalLink style={{ width: '0.75rem', height: '0.75rem' }} />
              ICJ Case Filing
            </button>
          </div>
        </div>
        
        {/* COMPACT LEGAL NOTICE */}
        <div 
          style={{
            backgroundColor: 'rgba(217, 119, 6, 0.2)',
            border: '1px solid rgba(217, 119, 6, 0.4)',
            borderRadius: '0.375rem',
            padding: '0.75rem',
            fontSize: '0.75rem',
            color: 'rgba(255, 255, 255, 0.9)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
            <AlertTriangle 
              style={{
                width: '1rem',
                height: '1rem',
                color: '#f59e0b',
                marginTop: '0.125rem',
                flexShrink: 0
              }}
            />
            <div>
              <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>
                International Court of Justice Provisional Measures
              </div>
              <div>
                This assessment is based on legal frameworks established under international law. 
                The ICJ has issued provisional measures indicating plausible risk of genocidal acts.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
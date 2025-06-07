import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface GenocideRevealProps {
  onShowFactPanel: () => void;
}

export default function GenocideReveal({ onShowFactPanel }: GenocideRevealProps) {
  return (
    <div 
      key="genocide-reveal-v2"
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
        padding: '1rem 0.5rem',
        paddingTop: '2rem',
        overflow: 'auto'
      }}
    >
      <div style={{ textAlign: 'center', maxWidth: '32rem', width: '100%' }}>
        <div 
          style={{
            fontSize: '3rem',
            fontWeight: 'bold',
            color: 'white',
            marginBottom: '1rem',
            animation: 'pulse 2s infinite',
            textShadow: '0 0 20px rgba(255,255,255,0.5)'
          }}
        >
          IT *IS* GENOCIDE
        </div>
        
        <div className="text-sm text-white mb-4 opacity-90">
          The legal threshold has been exceeded. The denial protocol has failed.
        </div>
        
        <Card className="bg-white bg-opacity-10 backdrop-blur-sm border-white border-opacity-20 mx-auto mb-4">
          <CardContent className="p-3 md:p-4 text-white">
            <h3 className="text-lg md:text-xl font-semibold mb-2 border-l-4 border-white pl-3">UN Convention on Genocide - Article II</h3>
            
            <blockquote className="text-sm md:text-base leading-snug italic mb-3">
              "Genocide means any of the following acts committed with intent to destroy, in whole{" "}
              <strong className="text-red-200">or in part</strong>, 
              a national, ethnical, racial or religious group, as such: (a) Killing members of the group..."
            </blockquote>
            
            <div className="text-center bg-black bg-opacity-30 p-3 rounded mb-3">
              <div className="text-lg font-bold text-red-200">Gaza: 54,677 killed • 18,000 children</div>
              <div className="text-sm">West Bank: 932 killed</div>
            </div>
            
            <Button 
              onClick={onShowFactPanel}
              className="w-full bg-white text-blood-900 hover:bg-gray-100 px-4 py-2 font-semibold"
            >
              Learn More About the Impact
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

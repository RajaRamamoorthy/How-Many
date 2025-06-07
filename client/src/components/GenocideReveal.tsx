import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface GenocideRevealProps {
  onShowFactPanel: () => void;
}

export default function GenocideReveal({ onShowFactPanel }: GenocideRevealProps) {
  return (
    <div className="fixed inset-0 bg-blood-900 flex items-center justify-center z-50 p-4 overflow-hidden">
      <div className="text-center max-w-3xl w-full max-h-screen flex flex-col justify-center">
        <div className="text-6xl md:text-7xl font-bold text-white mb-4 animate-pulse text-shadow-genocide">
          GENOCIDE
        </div>
        
        <Card className="bg-white bg-opacity-10 backdrop-blur-sm border-white border-opacity-20 mx-auto">
          <CardContent className="p-4 md:p-6 text-white">
            <h3 className="text-xl md:text-2xl font-semibold mb-3">UN Convention on Genocide - Article II</h3>
            
            <blockquote className="text-base md:text-lg leading-snug italic mb-4">
              "Genocide means any of the following acts committed with intent to destroy, in whole{" "}
              <strong className="text-red-200">or in part</strong>, 
              a national, ethnical, racial or religious group, as such: (a) Killing members of the group..."
            </blockquote>
            
            <div className="text-sm opacity-75 mb-4 leading-snug">
              The legal threshold does not require complete extermination. 
              Systematic killing of group members constitutes genocide under international law.
              <br />
              <strong>54,607 Palestinians killed</strong> • <strong>15,613 children</strong>
            </div>
            
            <Button 
              onClick={onShowFactPanel}
              className="bg-white text-blood-900 hover:bg-gray-100 px-6 py-2 font-semibold"
            >
              Learn More About the Impact
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

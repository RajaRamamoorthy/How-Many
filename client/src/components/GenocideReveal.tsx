import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface GenocideRevealProps {
  onShowFactPanel: () => void;
}

export default function GenocideReveal({ onShowFactPanel }: GenocideRevealProps) {
  return (
    <div className="fixed inset-0 bg-blood-900 flex items-center justify-center z-50 p-4">
      <div className="text-center max-w-4xl w-full">
        <div className="text-8xl font-bold text-white mb-8 animate-pulse text-shadow-genocide">
          GENOCIDE
        </div>
        
        <Card className="bg-white bg-opacity-10 backdrop-blur-sm border-white border-opacity-20">
          <CardContent className="p-8 text-white">
            <h3 className="text-2xl font-semibold mb-4">UN Convention on Genocide - Article II</h3>
            
            <blockquote className="text-lg leading-relaxed italic mb-6">
              "Genocide means any of the following acts committed with intent to destroy, in whole{" "}
              <strong className="text-red-200">or in part</strong>, 
              a national, ethnical, racial or religious group, as such: (a) Killing members of the group..."
            </blockquote>
            
            <div className="text-sm opacity-75 mb-6 leading-relaxed">
              The legal threshold does not require complete extermination. 
              Systematic killing of group members constitutes genocide under international law.
              <br /><br />
              <strong>54,607 Palestinians killed</strong> • <strong>15,613 children</strong>
            </div>
            
            <Button 
              onClick={onShowFactPanel}
              className="bg-white text-blood-900 hover:bg-gray-100 px-6 py-3 font-semibold"
            >
              Learn More About the Impact
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { X, Users, Building, Scale, Heart, RotateCcw } from "lucide-react";
import { CasualtyData } from "@shared/schema";

interface FactPanelProps {
  onClose: () => void;
  onRestart: () => void;
  casualtyData?: CasualtyData;
}

export default function FactPanel({ onClose, onRestart, casualtyData }: FactPanelProps) {
  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
      <div className="max-w-4xl mx-auto p-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-corporate-800">The Human Impact</h2>
          <Button 
            onClick={onClose}
            variant="ghost"
            size="icon"
            className="text-corporate-500 hover:text-corporate-700"
          >
            <X className="w-6 h-6" />
          </Button>
        </div>
        
        <div className="grid gap-8">
          {/* Children Impact */}
          <Card className="border-l-4 border-l-red-500 bg-red-50">
            <CardHeader>
              <CardTitle className="text-xl text-red-800 flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Children Bear the Greatest Cost
              </CardTitle>
            </CardHeader>
            <CardContent className="text-red-700 leading-relaxed space-y-3">
              <p>
                Over {casualtyData?.childCasualties.toLocaleString() || '15,613'} children have been killed—representing more than 28% of all casualties. 
                UNICEF has called the situation "unimaginable horrors" for Gaza's youngest population.
              </p>
              <div className="text-sm text-red-600">
                <strong>Source:</strong> UNICEF Emergency Reports on Gaza Crisis
              </div>
            </CardContent>
          </Card>

          {/* Infrastructure */}
          <Card className="border-l-4 border-l-orange-500 bg-orange-50">
            <CardHeader>
              <CardTitle className="text-xl text-orange-800 flex items-center">
                <Building className="w-5 h-5 mr-2" />
                Critical Infrastructure Destroyed
              </CardTitle>
            </CardHeader>
            <CardContent className="text-orange-700 space-y-2">
              <ul className="space-y-2">
                <li>• Healthcare system severely compromised</li>
                <li>• Educational facilities targeted and destroyed</li>
                <li>• Water treatment and power infrastructure damaged</li>
                <li>• Residential areas systematically demolished</li>
              </ul>
              <div className="text-sm text-orange-600 mt-4">
                <strong>Source:</strong> UN OCHA Humanitarian Response
              </div>
            </CardContent>
          </Card>

          {/* Legal Context */}
          <Card className="border-l-4 border-l-blue-500 bg-blue-50">
            <CardHeader>
              <CardTitle className="text-xl text-blue-800 flex items-center">
                <Scale className="w-5 h-5 mr-2" />
                International Legal Proceedings
              </CardTitle>
            </CardHeader>
            <CardContent className="text-blue-700 leading-relaxed space-y-3">
              <p>
                The International Court of Justice is currently examining South Africa's case alleging 
                genocide against Israel. The court has issued provisional measures while the case proceeds.
              </p>
              <p className="italic">
                "The scale and intensity of the killing and destruction in Gaza is unprecedented 
                and unparalleled in the organization's history."
              </p>
              <div className="text-sm text-blue-600">
                <strong>Source:</strong> International Court of Justice proceedings, UNICEF Executive Director Catherine Russell
              </div>
            </CardContent>
          </Card>

          {/* Mental Health Resources */}
          <Card className="border-l-4 border-l-green-500 bg-green-50">
            <CardHeader>
              <CardTitle className="text-xl text-green-800 flex items-center">
                <Heart className="w-5 h-5 mr-2" />
                Mental Health Support
              </CardTitle>
            </CardHeader>
            <CardContent className="text-green-700 space-y-2">
              <div>
                <p><strong>Crisis Text Line:</strong> Text HOME to 741741</p>
                <p><strong>National Suicide Prevention Lifeline:</strong> 988</p>
                <p><strong>SAMHSA National Helpline:</strong> 1-800-662-4357</p>
              </div>
              <div className="text-sm text-green-600 mt-4">
                Free, confidential, 24/7 treatment referral and information service
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 text-center space-x-4">
          <Button 
            onClick={onRestart}
            className="bg-corporate-600 text-white hover:bg-corporate-700 px-8 py-3 font-semibold"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset Interface
          </Button>
          <Button 
            onClick={onClose}
            variant="outline"
            className="px-8 py-3 font-semibold"
          >
            Close
          </Button>
        </div>

        <div className="mt-8 text-center text-sm text-corporate-500 leading-relaxed">
          This interactive experience is designed to confront the arbitrary nature of thresholds 
          when human lives are at stake. The 1948 Genocide Convention makes clear that intent to destroy 
          a group "in part" constitutes genocide under international law.
        </div>
      </div>
    </div>
  );
}

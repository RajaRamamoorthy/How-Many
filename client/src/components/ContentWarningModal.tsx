import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AlertTriangle, ExternalLink } from "lucide-react";

interface ContentWarningModalProps {
  onAccept: () => void;
  onReject: () => void;
}

export default function ContentWarningModal({ onAccept, onReject }: ContentWarningModalProps) {
  return (
    <Dialog open={true}>
      <DialogContent className="max-w-md">
        <DialogTitle className="sr-only">Content Warning</DialogTitle>
        <DialogDescription className="sr-only">
          This interactive tool addresses real-world violence and loss of life involving casualties of war, dark humor, and discussion of genocide and human rights.
        </DialogDescription>
        <div className="text-center">
          <div className="mb-4">
            <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto mb-2" />
            <h2 className="text-xl font-semibold text-corporate-800">Content Warning</h2>
          </div>
          
          <div className="space-y-3 text-sm text-corporate-600 mb-6 text-left">
            <p>This interactive tool addresses real-world violence and loss of life. Content includes:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>References to casualties of war</li>
              <li>Dark humor and satirical commentary</li>
              <li>Discussion of genocide and human rights</li>
            </ul>
            
            <div className="bg-blue-50 border-l-4 border-blue-400 p-3 rounded mt-4">
              <p className="font-medium text-blue-800 text-sm">Mental Health Resources:</p>
              <div className="text-blue-700 text-xs mt-1 space-y-1">
                <p>Crisis Text Line: Text HOME to 741741</p>
                <p>National Suicide Prevention Lifeline: 988</p>
                <a 
                  href="https://www.samhsa.gov/find-help/national-helpline" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 hover:underline"
                >
                  SAMHSA National Helpline <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="flex gap-3">
            <Button 
              onClick={onReject}
              variant="outline" 
              className="flex-1"
            >
              Exit
            </Button>
            <Button 
              onClick={onAccept}
              className="flex-1 bg-corporate-600 hover:bg-corporate-700"
            >
              I Understand, Continue
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

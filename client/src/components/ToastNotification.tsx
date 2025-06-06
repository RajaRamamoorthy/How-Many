import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { X, ClipboardList } from "lucide-react";

interface ToastNotificationProps {
  message: string;
  onClose: () => void;
}

export default function ToastNotification({ message, onClose }: ToastNotificationProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Animate in
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  return (
    <Card 
      className={`border-l-4 border-l-corporate-400 shadow-lg transform transition-all duration-300 ${
        isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
      }`}
    >
      <CardContent className="p-4">
        <div className="flex items-start">
          <ClipboardList className="w-4 h-4 text-corporate-500 mr-3 mt-1 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-corporate-900">System Notification</div>
            <div className="text-sm text-corporate-700 mt-1 leading-relaxed">
              {message}
            </div>
          </div>
          <Button
            onClick={handleClose}
            variant="ghost"
            size="icon"
            className="ml-2 h-6 w-6 text-corporate-400 hover:text-corporate-600 flex-shrink-0"
          >
            <X className="w-3 h-3" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

import { useState, useEffect } from "react";
import { Badge } from "./badge";
import { MessageSquare, X } from "lucide-react";
import Chatbot from "@/pages/Chatbot";
import { cn } from "@/lib/utils";

export function FloatingActionButton() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Auto-open on site visit after a small delay
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chatbot Pop-up */}
      <div 
        className={cn(
          "mb-4 transition-all duration-300 origin-bottom-right",
          isOpen ? "scale-100 opacity-100 pointer-events-auto" : "scale-50 opacity-0 pointer-events-none absolute bottom-16 right-0"
        )}
      >
        <Chatbot />
      </div>

      {/* Main FAB for Health Assistant */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center w-16 h-16 rounded-full bg-health-primary hover:bg-health-primary/90 text-white shadow-xl hover:scale-110 transition-all duration-300 glow-primary pulse-glow magnetic-button relative"
      >
        <div
          className={cn(
            "transition-all duration-300",
            isOpen ? "rotate-90 scale-0" : "rotate-0 scale-100",
            "absolute"
          )}
        >
          <MessageSquare className="h-8 w-8" />
        </div>
        
        <div
          className={cn(
            "transition-all duration-300",
            isOpen ? "rotate-0 scale-100" : "-rotate-90 scale-0",
            "absolute"
          )}
        >
          <X className="h-8 w-8" />
        </div>
        
        {/* Notification badge */}
        {!isOpen && (
          <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-red-500 text-white text-xs animate-bounce border-2 border-white dark:border-gray-900 rounded-full">
            1
          </Badge>
        )}
      </button>
    </div>
  );
}

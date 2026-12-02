import { useState } from "react";
import { MessageSquare, X } from "lucide-react";
import Chatbot from "@/pages/Chatbot";
import { cn } from "@/lib/utils";

export function FloatingActionButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chatbot Pop-up */}
      <div
        className={cn(
          "mb-3 origin-bottom-right transition-all duration-200",
          isOpen
            ? "scale-100 opacity-100 pointer-events-auto"
            : "scale-50 opacity-0 pointer-events-none absolute bottom-16 right-0",
        )}
      >
        <Chatbot />
      </div>

      {/* Main FAB for Health Assistant */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-colors hover:bg-primary/90"
        aria-label={isOpen ? "Close health assistant" : "Open health assistant"}
      >
        <div
          className={cn(
            "transition-all duration-300",
            isOpen ? "rotate-90 scale-0" : "rotate-0 scale-100",
            "absolute",
          )}
        >
          <MessageSquare className="h-6 w-6" />
        </div>

        <div
          className={cn(
            "transition-all duration-300",
            isOpen ? "rotate-0 scale-100" : "-rotate-90 scale-0",
            "absolute",
          )}
        >
          <X className="h-6 w-6" />
        </div>
      </button>
    </div>
  );
}

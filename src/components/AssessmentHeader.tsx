"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AssessmentHeader() {
  const router = useRouter();

  // Handle browser close/refresh
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, []);

  const handleExit = (destination: string) => {
    if (window.confirm("Are you sure you want to leave? This check-in takes just a minute or two and is really important for your mental health.")) {
      // Remove the listener so it doesn't block the programmatic routing if next.js uses window.location
      window.onbeforeunload = null; 
      router.push(destination);
    }
  };

  return (
    <header className="sticky top-0 z-50 flex justify-between items-center w-full px-10 py-4 shadow-sm bg-surface-bright/80 backdrop-blur-md border-b border-outline-variant/30">
      <span className="text-2xl font-bold text-primary">memor</span>
      <div className="flex gap-4">
        <button 
          onClick={() => handleExit("/student")}
          className="px-6 py-2 rounded-full text-sm bg-surface-container-high text-on-surface hover:opacity-90 transition-all font-medium"
        >
          Return to Dashboard
        </button>
        <button 
          onClick={() => handleExit("https://weschool.edu")} // Mock Juno/University hub exit
          className="px-6 py-2 rounded-full text-sm bg-secondary-container text-on-secondary-container hover:opacity-90 transition-all font-medium"
        >
          Exit to University Hub
        </button>
      </div>
    </header>
  );
}

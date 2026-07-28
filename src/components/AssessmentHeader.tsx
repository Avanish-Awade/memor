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
    <header className="sticky top-0 z-50 flex flex-col md:flex-row justify-between items-center w-full px-4 md:px-10 py-4 shadow-sm bg-surface-bright/80 backdrop-blur-md border-b border-outline-variant/30 gap-4 md:gap-0">
      <span className="text-2xl font-bold text-primary self-start md:self-auto">memor</span>
      <div className="flex gap-2 md:gap-4 w-full md:w-auto">
        <button 
          onClick={() => handleExit("/student")}
          className="flex-1 md:flex-none px-4 md:px-6 py-2 rounded-full text-xs md:text-sm bg-surface-container-high text-on-surface hover:opacity-90 transition-all font-medium text-center"
        >
          Return to Dashboard
        </button>
        <button 
          onClick={() => handleExit("https://weschool.edu")} // Mock Juno/University hub exit
          className="flex-1 md:flex-none px-4 md:px-6 py-2 rounded-full text-xs md:text-sm bg-secondary-container text-on-secondary-container hover:opacity-90 transition-all font-medium text-center"
        >
          Exit to Hub
        </button>
      </div>
    </header>
  );
}

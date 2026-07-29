"use client";

import { useState, useEffect } from "react";

export default function GuidedTour() {
  const [step, setStep] = useState(0);
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Basic check for first-time login
    const seen = localStorage.getItem("guided_tour_seen");
    if (!seen) {
      setShow(true);
    }
  }, []);

  if (!show) return null;

  const completeTour = () => {
    localStorage.setItem("guided_tour_seen", "true");
    setShow(false);
  };

  const steps = [
    {
      title: "Welcome to memor",
      content: "This platform is designed to support your mental well-being throughout your academic journey. Let's take a quick tour!"
    },
    {
      title: "Mental Health Basics",
      content: "Mental health is just as important as physical health. It involves your emotional, psychological, and social well-being. It is completely normal to struggle, and seeking help is a sign of strength, not weakness."
    },
    {
      title: "How This Platform Works",
      content: "We provide daily check-ins, restorative resources, and connect you with campus professionals if things get overwhelming. Your data is strictly protected."
    },
    {
      title: "The Campus Counselor",
      content: "Your campus counselor is a trained professional here to listen and help you navigate academic or personal stress. Their services are 100% confidential and free for students. You will find their contact info on your dashboard."
    },
    {
      title: "An Earnest Request",
      content: "Please be completely honest when logging your daily mood or taking an assessment. We understand it can be hard to open up, but your responses are securely encrypted. We can only provide the right support if we know how you are truly feeling."
    }
  ];

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-surface-container-lowest p-8 rounded-3xl max-w-lg w-full shadow-2xl border border-outline-variant relative overflow-hidden animate-in zoom-in-95">
        <div className="absolute top-0 left-0 w-full h-1 bg-surface-container-highest">
          <div 
            className="h-full bg-primary transition-all duration-300" 
            style={{ width: `${((step + 1) / steps.length) * 100}%` }}
          />
        </div>
        
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-primary-container text-primary rounded-full flex items-center justify-center">
            <span className="material-symbols-outlined">explore</span>
          </div>
          <h2 className="text-2xl font-bold text-on-surface">{steps[step].title}</h2>
        </div>
        
        <p className="text-on-surface-variant text-lg mb-8 leading-relaxed min-h-[100px]">
          {steps[step].content}
        </p>
        
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-on-surface-variant/70">
            Step {step + 1} of {steps.length}
          </span>
          <div className="flex gap-3">
            {step > 0 && (
              <button 
                onClick={() => setStep(step - 1)}
                className="px-6 py-2 rounded-xl text-primary font-bold hover:bg-primary/10 transition-colors"
              >
                Back
              </button>
            )}
            {step < steps.length - 1 ? (
              <button 
                onClick={() => setStep(step + 1)}
                className="px-6 py-2 rounded-xl bg-primary text-on-primary font-bold shadow-md hover:bg-primary/90 transition-colors"
              >
                Next
              </button>
            ) : (
              <button 
                onClick={completeTour}
                className="px-6 py-2 rounded-xl bg-secondary text-on-secondary font-bold shadow-md hover:scale-[0.98] transition-transform"
              >
                Get Started
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

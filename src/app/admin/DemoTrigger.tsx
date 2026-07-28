"use client";

import { useState } from "react";
import { MOCK_STUDENT_ID } from "@/utils/constants";

export default function DemoTrigger() {
  const [isFiring, setIsFiring] = useState(false);
  const [fired, setFired] = useState(false);

  const simulateJunoDrop = async () => {
    setIsFiring(true);
    setFired(false);

    try {
      const res = await fetch("/api/juno-webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ student_id: MOCK_STUDENT_ID }),
      });

      if (res.ok) {
        setFired(true);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsFiring(false);
      
      // Auto-hide success message
      setTimeout(() => setFired(false), 3000);
    }
  };

  return (
    <div className="bg-surface-container-low p-6 rounded-3xl border-2 border-dashed border-outline/50 relative overflow-hidden">
      <div className="absolute -right-4 -bottom-4 opacity-10">
        <span className="material-symbols-outlined text-9xl">warning</span>
      </div>
      
      <h3 className="font-bold text-on-surface mb-2 relative z-10 flex items-center gap-2">
        <span className="material-symbols-outlined text-error">science</span>
        Demo Control Panel
      </h3>
      <p className="text-sm text-on-surface-variant mb-6 relative z-10">
        Click below to simulate the Juno LMS sending an alert that the test student has missed recent assignments and their attendance dropped.
      </p>

      <button
        onClick={simulateJunoDrop}
        disabled={isFiring}
        className="relative z-10 w-full py-3 bg-inverse-surface text-inverse-on-surface font-bold rounded-xl hover:opacity-90 transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
      >
        <span className="material-symbols-outlined">bolt</span>
        {isFiring ? "Simulating..." : "Simulate Juno LMS Drop"}
      </button>

      {fired && (
        <div className="mt-4 p-3 bg-green-100 text-green-800 text-sm font-medium rounded-lg text-center animate-in fade-in relative z-10 flex items-center justify-center gap-2">
          <span className="material-symbols-outlined text-base">check_circle</span>
          Webhook fired! Engine triggered.
        </div>
      )}
    </div>
  );
}

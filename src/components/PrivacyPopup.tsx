"use client";

import { useState, useEffect } from "react";
import Link from "next/link";


export default function PrivacyPopup() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Check if cookie exists
    const hasAccepted = document.cookie.includes("privacy_accepted=true");
    if (!hasAccepted) {
      setShow(true);
    }
  }, []);

  const handleAccept = () => {
    document.cookie = "privacy_accepted=true; path=/; max-age=31536000"; // 1 year
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-md">
      <div className="bg-surface-container-lowest p-8 rounded-3xl max-w-lg w-full shadow-2xl border border-outline-variant text-center">
        <div className="mx-auto w-16 h-16 bg-primary-container rounded-2xl flex items-center justify-center mb-6">
          <span className="material-symbols-outlined text-primary text-3xl">shield_lock</span>
        </div>
        <h3 className="text-2xl font-bold text-on-surface mb-4">Your Privacy Matters</h3>
        <p className="text-on-surface-variant mb-6 text-sm">
          Before we continue, we want to let you know how we handle your data. Memor is designed to be a safe, confidential space for your mental wellness.
          However, as part of the triage system, severe clinical risks may trigger alerts to campus counselors to ensure your safety.
        </p>
        <Link 
            href="/privacy-policy" 
            target="_blank"
            className="text-primary hover:underline font-medium text-sm block mb-8"
        >
          Read the full Privacy Policy in detail
        </Link>
        <button
          onClick={handleAccept}
          className="w-full py-4 bg-primary text-on-primary rounded-xl font-bold hover:bg-primary/90 transition-colors shadow-md"
        >
          I Understand & Agree
        </button>
      </div>
    </div>
  );
}

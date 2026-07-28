"use client";

import { useState, useTransition } from "react";
import { logMood } from "@/app/student/actions";

export default function MoodPopup({ studentId, hasLoggedToday }: { studentId: string; hasLoggedToday: boolean }) {
  const [show, setShow] = useState(!hasLoggedToday);
  const [selectedScore, setSelectedScore] = useState<number | null>(null);
  const [isPending, startTransition] = useTransition();

  if (!show) return null;

  const emojis = [
    { score: 1, emoji: "😢", label: "Terrible" },
    { score: 2, emoji: "😕", label: "Bad" },
    { score: 3, emoji: "😐", label: "Okay" },
    { score: 4, emoji: "🙂", label: "Good" },
    { score: 5, emoji: "😄", label: "Great" },
  ];

  const handleSubmit = () => {
    if (selectedScore === null) return;
    startTransition(async () => {
      await logMood(studentId, selectedScore);
      setShow(false);
    });
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/60 backdrop-blur-md">
      <div className="bg-surface-container-lowest p-8 rounded-3xl max-w-md w-full shadow-2xl border border-outline-variant text-center">
        <h3 className="text-2xl font-bold text-on-surface mb-2">Daily Check-in</h3>
        <p className="text-on-surface-variant mb-8 text-sm">
          How are you feeling today? Please select one to continue to your dashboard.
        </p>

        <div className="flex justify-between items-center mb-8 px-2">
          {emojis.map((item) => (
            <button
              key={item.score}
              onClick={() => setSelectedScore(item.score)}
              className={`flex flex-col items-center gap-2 p-2 rounded-2xl transition-all ${
                selectedScore === item.score 
                  ? "bg-primary-container scale-110 shadow-sm ring-2 ring-primary/30" 
                  : "hover:bg-surface-container-low hover:scale-105 grayscale hover:grayscale-0"
              }`}
            >
              <span className="text-4xl">{item.emoji}</span>
              <span className={`text-xs font-medium ${selectedScore === item.score ? "text-primary" : "text-on-surface-variant"}`}>
                {item.label}
              </span>
            </button>
          ))}
        </div>

        <button
          onClick={handleSubmit}
          disabled={isPending || selectedScore === null}
          className="w-full py-4 bg-primary text-on-primary rounded-xl font-bold hover:bg-primary/90 transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? "Logging..." : "Log Mood & Continue"}
        </button>
      </div>
    </div>
  );
}

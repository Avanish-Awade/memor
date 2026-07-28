"use client";

import { useState, useTransition } from "react";
import { logMood } from "./actions";

export default function MoodLogger({ studentId }: { studentId: string }) {
  const [score, setScore] = useState(4);
  const [isPending, startTransition] = useTransition();
  const [submitted, setSubmitted] = useState(false);

  const emojis = ["Awful 😭", "Bad 😕", "Okay 😐", "Good 🙂", "Great 🤩"];

  const handleSubmit = () => {
    startTransition(async () => {
      await logMood(studentId, score);
      setSubmitted(true);
    });
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center py-6">
        <span className="material-symbols-outlined text-green-600 text-5xl mb-4">check_circle</span>
        <h4 className="text-lg font-medium text-on-surface">Reflection Logged</h4>
        <p className="text-on-surface-variant text-sm mt-2">Thanks for checking in today.</p>
      </div>
    );
  }

  return (
    <>
      <h3 className="text-sm font-semibold text-on-surface-variant uppercase mb-6">Daily Check-in</h3>
      <div className="space-y-6">
        <div>
          <div className="flex justify-between mb-4">
            <label className="font-medium text-on-surface">Stress Rating</label>
            <span className="font-bold text-primary">
              {score}/5 - {emojis[score - 1]}
            </span>
          </div>
          <input
            type="range"
            min="1"
            max="5"
            value={score}
            onChange={(e) => setScore(Number(e.target.value))}
            className="w-full h-2 bg-surface-container-high rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between text-xs text-on-surface-variant mt-2 px-1 opacity-60">
            <span>Low</span>
            <span>High</span>
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={isPending}
          className="w-full py-3 bg-secondary-container text-on-secondary-container font-medium rounded-xl hover:bg-secondary-fixed transition-colors disabled:opacity-50"
        >
          {isPending ? "Logging..." : "Log Morning Reflection"}
        </button>
      </div>
    </>
  );
}

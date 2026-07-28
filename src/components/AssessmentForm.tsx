"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

export type Question = {
  id: string;
  text: string;
  options: { label: string; score: number }[];
};

export default function AssessmentForm({
  title,
  description,
  questions,
  submitAction,
  type,
}: {
  title: string;
  description: string;
  questions: Question[];
  type: string;
  submitAction: (totalScore: number, answers?: Record<string, number>) => Promise<void>;
}) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isPending, startTransition] = useTransition();

  const totalSteps = questions.length + 1; // +1 for the submit step

  const handleSelect = (qId: string, score: number) => {
    setAnswers((prev) => ({ ...prev, [qId]: score }));
    setTimeout(() => {
      if (currentStep < questions.length) {
        setCurrentStep((prev) => prev + 1);
      }
    }, 300); // Small delay for UX
  };

  const handleSubmit = () => {
    const totalScore = Object.values(answers).reduce((a, b) => a + b, 0);
    startTransition(async () => {
      await submitAction(totalScore, answers);
    });
  };

  const percent = ((currentStep + 1) / totalSteps) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto py-12 px-4">
      {/* Progress Bar */}
      <div className="mb-12">
        <div className="flex justify-between mb-4">
          <span className="text-xs text-outline uppercase tracking-widest font-semibold">
            Question {currentStep + 1} of {totalSteps}
          </span>
          <span className="text-xs text-primary font-bold">{Math.round(percent)}%</span>
        </div>
        <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-500 ease-out"
            style={{ width: `${percent}%` }}
          ></div>
        </div>
      </div>

      <div className="bg-white/70 backdrop-blur-md p-8 rounded-3xl border border-outline-variant shadow-sm space-y-6">
        <div className="w-16 h-16 bg-primary-container rounded-2xl flex items-center justify-center text-on-primary-container mb-6">
          <span className="material-symbols-outlined text-4xl">psychology_alt</span>
        </div>
        <h1 className="text-3xl font-bold text-on-surface">{title}</h1>
        <p className="text-on-surface-variant mb-8">{description}</p>

        {currentStep < questions.length ? (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500" key={currentStep}>
            <p className="text-lg font-semibold text-on-surface">
              {currentStep + 1}. {questions[currentStep].text}
            </p>
            <div className="grid grid-cols-1 gap-3">
              {questions[currentStep].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleSelect(questions[currentStep].id, opt.score)}
                  className={`flex items-center gap-3 p-4 rounded-xl border transition-all text-left ${
                    answers[questions[currentStep].id] === opt.score
                      ? "border-primary bg-primary-container/20 ring-2 ring-primary/50"
                      : "border-outline-variant hover:bg-surface-container-low"
                  }`}
                >
                  <span className="text-sm font-medium text-on-surface flex-1">{opt.label}</span>
                  {answers[questions[currentStep].id] === opt.score && (
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 text-center py-8">
            <span className="material-symbols-outlined text-6xl text-primary mb-4">task_alt</span>
            <h2 className="text-2xl font-bold">You're all done.</h2>
            <p className="text-on-surface-variant">Thank you for completing the assessment.</p>
            <button
              onClick={handleSubmit}
              disabled={isPending}
              className="mt-6 w-full py-4 bg-primary text-on-primary rounded-xl font-bold hover:scale-[0.98] transition-transform shadow-md disabled:opacity-50"
            >
              {isPending ? "Submitting..." : "Submit Answers"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

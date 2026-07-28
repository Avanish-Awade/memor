import AssessmentForm from "@/components/AssessmentForm";
import { submitTier2Assessment } from "@/app/actions/assessments";

// Mock General Mental Health Questionnaire abbreviated questions for MVP
const tier2Questions = [
  {
    id: "q1",
    text: "I found it hard to wind down.",
    options: [
      { label: "Did not apply to me at all", score: 0 },
      { label: "Applied to me to some degree", score: 1 },
      { label: "Applied to me to a considerable degree", score: 2 },
      { label: "Applied to me very much", score: 3 },
    ],
  },
  {
    id: "q2",
    text: "I felt that I was using a lot of nervous energy.",
    options: [
      { label: "Did not apply to me at all", score: 0 },
      { label: "Applied to me to some degree", score: 1 },
      { label: "Applied to me to a considerable degree", score: 2 },
      { label: "Applied to me very much", score: 3 },
    ],
  },
  {
    id: "q3",
    text: "I felt down-hearted and blue.",
    options: [
      { label: "Did not apply to me at all", score: 0 },
      { label: "Applied to me to some degree", score: 1 },
      { label: "Applied to me to a considerable degree", score: 2 },
      { label: "Applied to me very much", score: 3 },
    ],
  },
];

export default function GeneralAssessmentPage() {
  return (
    <div className="min-h-screen bg-surface-bright flex flex-col">
      <header className="sticky top-0 z-50 flex justify-between items-center w-full px-10 py-4 shadow-sm bg-surface-bright/80 backdrop-blur-md border-b border-outline-variant/30">
        <span className="text-2xl font-bold text-primary">memor</span>
        <button className="px-6 py-2 rounded-full text-sm bg-secondary-container text-on-secondary-container hover:opacity-90 transition-all font-medium">
          Exit to University Hub
        </button>
      </header>

      <main className="flex-grow">
        <AssessmentForm
          title="General Health Check-in"
          description="Please answer the following based on how you've felt over the past week. This helps us understand your current baseline."
          questions={tier2Questions}
          type="TIER_2"
          submitAction={submitTier2Assessment}
        />
      </main>
    </div>
  );
}

import AssessmentForm from "@/components/AssessmentForm";
import { submitTier3Assessment } from "@/app/actions/assessments";

// Mock DASS-21 abbreviated questions for MVP
const tier3Questions = [
  {
    id: "q1",
    text: "Little interest or pleasure in doing things",
    options: [
      { label: "Not at all", score: 0 },
      { label: "Several days", score: 1 },
      { label: "More than half the days", score: 2 },
      { label: "Nearly every day", score: 3 },
    ],
  },
  {
    id: "q2",
    text: "Feeling down, depressed, or hopeless",
    options: [
      { label: "Not at all", score: 0 },
      { label: "Several days", score: 1 },
      { label: "More than half the days", score: 2 },
      { label: "Nearly every day", score: 3 },
    ],
  },
  {
    id: "q3",
    text: "Trouble falling or staying asleep, or sleeping too much",
    options: [
      { label: "Not at all", score: 0 },
      { label: "Several days", score: 1 },
      { label: "More than half the days", score: 2 },
      { label: "Nearly every day", score: 3 },
    ],
  },
  {
    id: "q9",
    text: "Thoughts that you would be better off dead, or of hurting yourself",
    options: [
      { label: "Not at all", score: 0 },
      { label: "Several days", score: 1 },
      { label: "More than half the days", score: 2 },
      { label: "Nearly every day", score: 3 },
    ],
  }
];

export default function SpecificAssessmentPage() {
  return (
    <div className="min-h-screen bg-surface-bright flex flex-col">
      <header className="sticky top-0 z-50 flex justify-between items-center w-full px-10 py-4 shadow-sm bg-surface-bright/80 backdrop-blur-md border-b border-outline-variant/30">
        <span className="text-2xl font-bold text-primary">memor</span>
        <button className="px-6 py-2 rounded-full text-sm bg-secondary-container text-on-secondary-container hover:opacity-90 transition-all font-medium">
          Exit to University Hub
        </button>
      </header>

      <main className="flex-grow">
        {/* Ethical disclaimer for MVP */}
        <div className="w-full max-w-2xl mx-auto px-4 mt-8">
            <div className="bg-primary-container/10 border border-primary-container text-on-surface-variant p-4 rounded-xl text-sm flex gap-3 items-start">
                <span className="material-symbols-outlined text-primary">info</span>
                <p>
                    <strong>Confidentiality Notice:</strong> This tool provides a preliminary screening. 
                    If you indicate you are in immediate crisis or at risk of harm, our system may alert 
                    a campus counselor to ensure your safety.
                </p>
            </div>
        </div>

        <AssessmentForm
          title="Clinical Screening"
          description="Based on your previous answers, we need a bit more detail to provide the right support. Over the last 2 weeks, how often have you been bothered by the following problems?"
          questions={tier3Questions}
          type="TIER_3"
          submitAction={submitTier3Assessment}
        />
      </main>
    </div>
  );
}

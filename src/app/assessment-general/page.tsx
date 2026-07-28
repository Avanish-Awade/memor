import AssessmentForm from "@/components/AssessmentForm";
import { submitTier2Assessment } from "@/app/actions/assessments";
import { GHQ_12 } from "@/utils/questionnaires";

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
          questions={GHQ_12}
          type="TIER_2"
          submitAction={submitTier2Assessment}
        />
      </main>
    </div>
  );
}

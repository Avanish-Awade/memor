import AssessmentForm from "@/components/AssessmentForm";
import AssessmentHeader from "@/components/AssessmentHeader";
import { submitTier2Assessment } from "@/app/actions/assessments";
import { GHQ_12 } from "@/utils/questionnaires";

export default function GeneralAssessmentPage() {
  return (
    <div className="min-h-screen bg-surface-bright flex flex-col">
      <AssessmentHeader />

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

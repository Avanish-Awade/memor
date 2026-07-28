import Link from "next/link";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-surface-bright flex flex-col py-12 px-6">
      <div className="max-w-3xl mx-auto bg-surface-container-lowest p-10 rounded-3xl shadow-sm border border-outline-variant/30">
        <h1 className="text-4xl font-bold text-primary mb-6">Privacy Policy</h1>
        <div className="space-y-6 text-on-surface-variant leading-relaxed">
          <p>
            Welcome to Memor. Your privacy and trust are our top priorities. This Privacy Policy outlines how we collect, use, and protect your information when you use our platform.
          </p>
          
          <h2 className="text-2xl font-semibold text-on-surface mt-8 mb-4">1. Data Collection</h2>
          <p>
            We collect data that you provide directly to us, such as your daily mood logs, assessment questionnaire responses (e.g., GHQ-12, DASS-21), and basic demographic information provided by your university LMS (e.g., WeSchool Mumbai).
          </p>

          <h2 className="text-2xl font-semibold text-on-surface mt-8 mb-4">2. Use of Information</h2>
          <p>
            Your data is used to calculate your mental wellness baseline and provide personalized support plans. We analyze trends to offer interventions and self-help resources tailored to your current state.
          </p>

          <h2 className="text-2xl font-semibold text-on-surface mt-8 mb-4">3. Confidentiality and Campus Counselor Alerts</h2>
          <p>
            <strong>Standard Confidentiality:</strong> Your daily mood logs and general assessments are kept strictly confidential. University staff do not have access to your individual mood records under normal circumstances.
          </p>
          <p>
            <strong>Crisis and Severe Risk Exception:</strong> As part of our 2-tier triage system, if your assessment scores indicate a severe risk of harm to yourself or others, our system will automatically trigger a secure, silent alert to a designated campus counselor. This is done solely to ensure your immediate safety and well-being.
          </p>

          <h2 className="text-2xl font-semibold text-on-surface mt-8 mb-4">4. Data Security</h2>
          <p>
            We implement standard security measures to protect your data against unauthorized access. Your data is encrypted in transit and at rest.
          </p>
        </div>

        <div className="mt-12 pt-6 border-t border-outline-variant">
          <Link href="/student" className="text-primary font-medium hover:underline">
            &larr; Return to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

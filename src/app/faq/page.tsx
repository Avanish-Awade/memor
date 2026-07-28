import Link from "next/link";

const FAQS = [
  {
    question: "What is mental health?",
    answer: "Mental health includes our emotional, psychological, and social well-being. It affects how we think, feel, and act. It also helps determine how we handle stress, relate to others, and make healthy choices."
  },
  {
    question: "Why does mental health matter?",
    answer: "Mental health is essential at every stage of life. Poor mental health can negatively impact your academic performance, physical health, and relationships. It is just as critical as physical health and should never be brushed away or trivialized."
  },
  {
    question: "What is a campus counselor?",
    answer: "A campus counselor is a trained professional who provides confidential emotional and psychological support. They are equipped to help you manage stress, anxiety, academic pressures, and personal crises."
  },
  {
    question: "Is this platform confidential?",
    answer: "Absolutely. We use a Zero-Knowledge architecture. Your personal information and daily check-ins are strictly encrypted. Only if you trigger a Severe clinical alert will a counselor be notified to ensure your safety."
  },
  {
    question: "What is the General Assessment (GHQ-12)?",
    answer: "The General Health Questionnaire (GHQ-12) is a standard, globally recognized screening tool designed to detect current non-psychotic psychiatric disorders and general mental distress over the past few weeks."
  },
  {
    question: "What is the Specific Assessment (DASS-21)?",
    answer: "The Depression, Anxiety, and Stress Scale (DASS-21) is a 21-item clinical screening tool used to measure the emotional states of depression, anxiety, and stress. Note: It provides a screening, not a medical diagnosis."
  },
  {
    question: "How does the platform know I need an assessment?",
    answer: "memor integrates securely with your university's Learning Management System (LMS). If we detect a sudden drop in your attendance or academic scores, the system proactively checks in on you, ensuring nobody slips through the cracks."
  },
  {
    question: "What should I do if I feel overwhelmed right now?",
    answer: "Please reach out immediately. You can view the 'Drop-in Hours' and direct contact lines for the campus counselor on your dashboard, or dial the national emergency crisis hotline (e.g., 988 or 14416 in India)."
  },
  {
    question: "Who can see my data?",
    answer: "No one except you, unless you are in immediate danger. University administrators, professors, and peers cannot see your mood logs, survey responses, or platform usage."
  },
  {
    question: "Are the mindfulness exercises mandatory?",
    answer: "No, they are completely optional restorative resources designed to help you ground yourself. We highly recommend utilizing the breathing and guided meditation tools regularly for optimal focus."
  },
  {
    question: "How often should I log my mood?",
    answer: "We recommend logging your mood once a day. The daily mood pop-up makes this process take less than 5 seconds, helping you build a historical trend of your well-being."
  }
];

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-surface-bright flex flex-col">
      <header className="sticky top-0 z-50 flex justify-between items-center w-full px-4 md:px-10 py-4 shadow-sm bg-surface-bright/80 backdrop-blur-md border-b border-outline-variant/30">
        <span className="text-2xl font-bold text-primary">memor</span>
        <Link
          href="/student"
          className="px-6 py-2 rounded-full text-sm bg-surface-container-high text-on-surface hover:opacity-90 transition-all font-medium"
        >
          Return to Dashboard
        </Link>
      </header>

      <main className="flex-grow p-4 md:p-10 pb-24 flex justify-center">
        <div className="w-full max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-on-surface mb-4">Frequently Asked Questions</h1>
            <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
              Everything you need to know about mental health, counseling, and how memor protects your privacy.
            </p>
          </div>

          <div className="grid gap-6">
            {FAQS.map((faq, index) => (
              <div key={index} className="bg-white/70 backdrop-blur-md p-6 md:p-8 rounded-3xl border border-outline-variant shadow-sm transition-all hover:shadow-md">
                <h3 className="text-xl font-bold text-primary mb-3 flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary mt-1">help</span>
                  {faq.question}
                </h3>
                <p className="text-on-surface-variant leading-relaxed pl-9">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

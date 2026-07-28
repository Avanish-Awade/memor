import Link from "next/link";

export default async function SupportPlanPage({
  searchParams,
}: {
  searchParams: Promise<{ severity?: string }>;
}) {
  const { severity = "Low" } = await searchParams;

  return (
    <div className="min-h-screen bg-surface-bright flex flex-col">
      <header className="sticky top-0 z-50 flex justify-between items-center w-full px-10 py-4 shadow-sm bg-surface-bright/80 backdrop-blur-md border-b border-outline-variant/30">
        <span className="text-2xl font-bold text-primary">memor</span>
        <Link
          href="/student"
          className="px-6 py-2 rounded-full text-sm bg-secondary-container text-on-secondary-container hover:opacity-90 transition-all font-medium"
        >
          Back to Dashboard
        </Link>
      </header>

      <main className="flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-3xl">
          {severity === "Low" && (
            <div className="bg-white/70 backdrop-blur-md p-10 rounded-3xl border border-outline-variant shadow-sm text-center">
              <span className="material-symbols-outlined text-7xl text-primary mb-6">spa</span>
              <h1 className="text-4xl font-bold text-on-surface mb-4">You're doing okay.</h1>
              <p className="text-lg text-on-surface-variant mb-8 max-w-xl mx-auto">
                Your check-in indicates a manageable level of stress. We recommend continuing your restorative habits.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                <div className="p-4 border border-outline-variant rounded-2xl bg-surface-container-low">
                  <h3 className="font-bold text-primary mb-2">Self-Guided CBT</h3>
                  <p className="text-sm text-on-surface-variant">Access our library of cognitive behavioral modules to build resilience.</p>
                </div>
                <div className="p-4 border border-outline-variant rounded-2xl bg-surface-container-low">
                  <h3 className="font-bold text-primary mb-2">Peer Support Groups</h3>
                  <p className="text-sm text-on-surface-variant">Join a weekly drop-in session with students facing similar challenges.</p>
                </div>
              </div>
            </div>
          )}

          {severity === "Moderate" && (
            <div className="bg-white/70 backdrop-blur-md p-10 rounded-3xl border border-secondary shadow-sm text-center">
              <span className="material-symbols-outlined text-7xl text-secondary mb-6">event_available</span>
              <h1 className="text-4xl font-bold text-on-surface mb-4">Let's talk about it.</h1>
              <p className="text-lg text-on-surface-variant mb-8 max-w-xl mx-auto">
                Your check-in indicates you've been struggling lately. Talking to a professional can help you navigate this period.
              </p>
              <button className="w-full max-w-sm mx-auto py-4 bg-secondary text-on-secondary rounded-xl font-bold hover:scale-[0.98] transition-transform shadow-md flex items-center justify-center gap-2">
                <span className="material-symbols-outlined">calendar_month</span>
                Book Campus Counselor
              </button>
            </div>
          )}

          {severity === "Severe" && (
            <div className="bg-error-container/20 p-10 rounded-3xl border-2 border-error shadow-lg text-center animate-in fade-in zoom-in duration-500">
              <span className="material-symbols-outlined text-7xl text-error mb-6">warning</span>
              <h1 className="text-4xl font-bold text-error mb-4">Priority Support Needed</h1>
              <p className="text-lg text-on-surface-variant mb-8 max-w-xl mx-auto">
                Based on your screening, we recommend immediate support. You do not have to carry this alone.
              </p>
              <div className="space-y-4 max-w-md mx-auto">
                <button className="w-full py-4 bg-error text-on-error rounded-xl font-bold hover:scale-[0.98] transition-transform shadow-md flex items-center justify-center gap-3">
                  <span className="material-symbols-outlined">support_agent</span>
                  24/7 Crisis Hotline
                </button>
                <button className="w-full py-4 border-2 border-outline-variant text-on-surface font-bold rounded-xl hover:bg-surface-container-low transition-colors">
                  View Safety Protocol
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

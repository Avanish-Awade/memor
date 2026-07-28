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
                Your check-in indicates a manageable level of stress. We highly recommend continuing your restorative habits by utilizing the resources on your dashboard.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                <Link href="/student" className="p-4 border border-outline-variant rounded-2xl bg-surface-container-low hover:bg-surface-container transition-colors block">
                  <h3 className="font-bold text-primary mb-2 flex items-center gap-2"><span className="material-symbols-outlined">self_improvement</span> Mindfulness</h3>
                  <p className="text-sm text-on-surface-variant">Access guided breathing and grounding exercises on your dashboard.</p>
                </Link>
                <Link href="/student" className="p-4 border border-outline-variant rounded-2xl bg-surface-container-low hover:bg-surface-container transition-colors block">
                  <h3 className="font-bold text-tertiary mb-2 flex items-center gap-2"><span className="material-symbols-outlined">health_metrics</span> General Health</h3>
                  <p className="text-sm text-on-surface-variant">Check out tips for better sleep and physical wellness on your dashboard.</p>
                </Link>
              </div>
            </div>
          )}

          {severity === "Moderate" && (
            <div className="bg-white/70 backdrop-blur-md p-10 rounded-3xl border border-secondary shadow-sm text-center">
              <span className="material-symbols-outlined text-7xl text-secondary mb-6">event_available</span>
              <h1 className="text-4xl font-bold text-on-surface mb-4">Let's talk about it.</h1>
              <p className="text-lg text-on-surface-variant mb-8 max-w-xl mx-auto">
                Your check-in indicates you've been struggling lately. Talking to a professional can help you navigate this period. Your campus counselor is available and ready to help.
              </p>
              
              <div className="bg-surface-container-low border border-outline-variant/50 p-6 rounded-2xl max-w-sm mx-auto mb-8 text-left">
                <p className="text-xs text-on-surface-variant uppercase tracking-wider font-semibold mb-3">Counselor Contact</p>
                <a href="tel:+919876543210" className="flex items-center gap-2 text-sm text-secondary font-bold hover:underline mb-2">
                  <span className="material-symbols-outlined">call</span> +91 98765 43210
                </a>
                <a href="mailto:counselor@weschool.edu" className="flex items-center gap-2 text-sm text-secondary font-bold hover:underline">
                  <span className="material-symbols-outlined">mail</span> counselor@weschool.edu
                </a>
              </div>

              <button className="w-full max-w-sm mx-auto py-4 bg-secondary text-on-secondary rounded-xl font-bold hover:scale-[0.98] transition-transform shadow-md flex items-center justify-center gap-2">
                <span className="material-symbols-outlined">calendar_month</span>
                Book Campus Counselor
              </button>
            </div>
          )}

          {severity === "Severe" && (
            <div className="bg-error-container/20 p-10 rounded-3xl border-2 border-error shadow-lg text-center animate-in fade-in zoom-in duration-500 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-error animate-pulse"></div>
              <span className="material-symbols-outlined text-7xl text-error mb-4">warning</span>
              <h1 className="text-4xl font-bold text-error mb-4">Immediate Support Required</h1>
              <p className="text-lg text-on-surface mb-6 max-w-xl mx-auto font-medium">
                Based on your screening, we strongly urge you to contact the campus counselor immediately. You do not have to carry this alone.
              </p>
              
              <div className="bg-white border-2 border-error/20 p-6 rounded-2xl max-w-md mx-auto mb-6 text-left shadow-sm">
                <p className="text-xs text-error uppercase tracking-wider font-bold mb-3 flex items-center gap-1"><span className="material-symbols-outlined text-sm">contact_support</span> Primary Contact</p>
                <a href="tel:+919876543210" className="flex items-center gap-2 text-lg text-on-surface font-bold hover:underline mb-2">
                  <span className="material-symbols-outlined text-secondary">call</span> Counselor: +91 98765 43210
                </a>
                <a href="tel:988" className="flex items-center gap-2 text-lg text-error font-bold hover:underline">
                  <span className="material-symbols-outlined">emergency</span> 24/7 Crisis Hotline: 988
                </a>
              </div>

              <div className="bg-green-600 text-white p-4 rounded-xl max-w-md mx-auto text-sm font-medium shadow-md flex gap-3 text-left mb-8 items-start">
                <span className="material-symbols-outlined text-white">psychology</span>
                <p><strong>Next steps:</strong> Please move to a safe space. After speaking with a professional, confide in a trusted loved one or friend.</p>
              </div>

              <div className="space-y-3 max-w-md mx-auto">
                <Link href="/student" className="w-full py-4 bg-error text-on-error rounded-xl font-bold hover:scale-[0.98] transition-transform shadow-md flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined">home</span>
                  Return to Safe Dashboard
                </Link>
                <Link href="/student" className="w-full py-3 border-2 border-outline-variant text-on-surface font-bold rounded-xl hover:bg-surface-container-low transition-colors block">
                  Access Mindfulness Resources
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

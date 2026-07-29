import Link from "next/link";

export default function VoluntaryAssessments({
  ghqCooldownActive,
  dassCooldownActive,
}: {
  ghqCooldownActive: boolean;
  dassCooldownActive: boolean;
}) {
  return (
    <div className="mt-8 bg-surface-container-lowest p-6 md:p-8 rounded-3xl border border-outline-variant shadow-sm relative overflow-hidden">
      <div className="absolute -right-4 -top-4 opacity-5">
        <span className="material-symbols-outlined text-9xl">assignment</span>
      </div>
      <div className="relative z-10">
        <h3 className="text-2xl font-bold text-on-surface mb-2 flex items-center gap-3">
          <span className="material-symbols-outlined text-primary">assignment</span>
          Voluntary Assessments
        </h3>
        <p className="text-on-surface-variant mb-6 max-w-2xl">
          If you feel the need to check in on your mental well-being outside of our automated prompts, you can voluntarily take a clinical screening below. Cooldown periods apply to prevent assessment fatigue.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className={`p-5 rounded-2xl border ${ghqCooldownActive ? 'bg-surface-variant/30 border-outline-variant/50' : 'bg-primary-container/20 border-primary/30'} flex flex-col justify-between`}>
            <div>
              <h4 className="font-bold text-lg text-on-surface mb-1">General Assessment (GHQ-12)</h4>
              <p className="text-sm text-on-surface-variant mb-4">A standard screening for general mental distress.</p>
            </div>
            {ghqCooldownActive ? (
              <div className="w-full py-2 bg-surface-variant/50 text-on-surface-variant text-center rounded-xl font-medium text-sm flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-sm">schedule</span>
                On Cooldown (3 Days)
              </div>
            ) : (
              <Link
                href="/assessment-general"
                className="w-full py-2 bg-primary text-on-primary text-center rounded-xl font-medium text-sm hover:bg-primary/90 transition-colors shadow-sm"
              >
                Take Assessment
              </Link>
            )}
          </div>

          <div className={`p-5 rounded-2xl border ${dassCooldownActive ? 'bg-surface-variant/30 border-outline-variant/50' : 'bg-tertiary-container/20 border-tertiary/30'} flex flex-col justify-between`}>
            <div>
              <h4 className="font-bold text-lg text-on-surface mb-1">Specific Assessment (DASS-21)</h4>
              <p className="text-sm text-on-surface-variant mb-4">A clinical screening for Depression, Anxiety, and Stress.</p>
            </div>
            {dassCooldownActive ? (
              <div className="w-full py-2 bg-surface-variant/50 text-on-surface-variant text-center rounded-xl font-medium text-sm flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-sm">schedule</span>
                On Cooldown (7 Days)
              </div>
            ) : (
              <Link
                href="/assessment-specific"
                className="w-full py-2 bg-tertiary text-on-tertiary text-center rounded-xl font-medium text-sm hover:bg-tertiary/90 transition-colors shadow-sm"
              >
                Take Assessment
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

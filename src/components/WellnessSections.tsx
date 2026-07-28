"use client";

export default function WellnessSections() {
  return (
    <>
      {/* Mindfulness & General Healthcare */}
      <div className="col-span-12 lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-primary-container/20 p-6 rounded-3xl border border-primary/20 shadow-sm relative overflow-hidden group flex flex-col">
          <div className="absolute -right-4 -top-4 opacity-5 transition-transform group-hover:scale-110">
            <span className="material-symbols-outlined text-9xl">self_improvement</span>
          </div>
          <div className="flex items-center gap-3 mb-4 relative z-10">
            <span className="material-symbols-outlined text-primary text-3xl">spa</span>
            <h3 className="font-bold text-xl text-primary">Mindfulness</h3>
          </div>
          <p className="text-on-surface-variant text-sm mb-6 relative z-10 flex-1">
            Take 5 minutes to ground yourself. A calm mind improves focus, retention, and academic performance.
          </p>
          <div className="space-y-3 relative z-10">
            <a href="https://www.youtube.com/watch?v=inpok4MKVLM" target="_blank" rel="noopener noreferrer" className="w-full py-3 bg-white text-primary font-bold rounded-xl shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2">
              <span className="material-symbols-outlined">play_circle</span>
              Start Breathing Exercise
            </a>
            <a href="https://www.youtube.com/watch?v=ZToicYcHIOU" target="_blank" rel="noopener noreferrer" className="w-full py-3 border border-primary/20 bg-white/50 text-primary font-bold rounded-xl hover:bg-white transition-all flex items-center justify-center gap-2">
              <span className="material-symbols-outlined">headphones</span>
              Guided Meditation Audio
            </a>
          </div>
        </div>

        <div className="bg-tertiary-container/20 p-6 rounded-3xl border border-tertiary/20 shadow-sm relative overflow-hidden group flex flex-col">
          <div className="absolute -right-4 -top-4 opacity-5 transition-transform group-hover:scale-110">
            <span className="material-symbols-outlined text-9xl">fitness_center</span>
          </div>
          <div className="flex items-center gap-3 mb-4 relative z-10">
            <span className="material-symbols-outlined text-tertiary text-3xl">health_metrics</span>
            <h3 className="font-bold text-xl text-tertiary">General Health</h3>
          </div>
          <p className="text-on-surface-variant text-sm mb-6 relative z-10 flex-1">
            A healthy body supports a healthy mind. Ensure you're getting 7+ hours of sleep and staying hydrated.
          </p>
          <div className="space-y-3 relative z-10">
            <a href="https://www.sleepfoundation.org/sleep-hygiene" target="_blank" rel="noopener noreferrer" className="w-full py-3 bg-white text-tertiary font-bold rounded-xl shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2">
              <span className="material-symbols-outlined">bedtime</span>
              Sleep Hygiene Guide
            </a>
            <a href="https://www.mayoclinic.org/healthy-lifestyle/nutrition-and-healthy-eating/in-depth/water/art-20044256" target="_blank" rel="noopener noreferrer" className="w-full py-3 border border-tertiary/20 bg-white/50 text-tertiary font-bold rounded-xl hover:bg-white transition-all flex items-center justify-center gap-2">
              <span className="material-symbols-outlined">water_drop</span>
              Hydration Basics
            </a>
          </div>
        </div>
      </div>

      {/* Counselor Widget */}
      <div className="col-span-12 lg:col-span-4 bg-surface-container-low p-6 rounded-3xl border border-outline-variant/50 shadow-sm relative overflow-hidden flex flex-col">
        <div className="absolute right-0 top-0 w-32 h-32 bg-secondary/10 rounded-bl-full -z-0"></div>
        <div className="flex items-center gap-3 mb-6 relative z-10">
          <div className="w-12 h-12 bg-secondary-container text-on-secondary-container rounded-full flex items-center justify-center shadow-sm">
            <span className="material-symbols-outlined text-xl">support_agent</span>
          </div>
          <div>
            <h3 className="font-bold text-lg text-on-surface">Campus Counselor</h3>
            <p className="text-xs text-on-surface-variant font-medium">Free & Confidential</p>
          </div>
        </div>
        
        <div className="flex-1 space-y-5 relative z-10">
          <div className="bg-white/50 p-4 rounded-2xl border border-outline-variant/30">
            <p className="text-xs text-on-surface-variant uppercase tracking-wider font-bold mb-2">Drop-in Hours</p>
            <p className="text-sm font-medium text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-base text-secondary">schedule</span>
              Mon - Fri, 9:00 AM - 5:00 PM
            </p>
          </div>
          
          <div className="bg-white/50 p-4 rounded-2xl border border-outline-variant/30">
            <p className="text-xs text-on-surface-variant uppercase tracking-wider font-bold mb-3">Direct Contact</p>
            <div className="flex flex-col gap-3">
              <a href="tel:+919876543210" className="flex items-center gap-3 text-sm text-secondary font-bold hover:underline bg-secondary/5 p-2 rounded-lg">
                <span className="material-symbols-outlined text-base">call</span>
                +91 98765 43210
              </a>
              <a href="mailto:counselor@weschool.edu" className="flex items-center gap-3 text-sm text-secondary font-bold hover:underline bg-secondary/5 p-2 rounded-lg">
                <span className="material-symbols-outlined text-base">mail</span>
                counselor@weschool.edu
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

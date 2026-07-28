"use client";

export default function WellnessSections() {
  return (
    <>
      {/* Mindfulness & General Healthcare */}
      <div className="col-span-12 lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-primary-container/20 p-6 rounded-3xl border border-primary/20 shadow-sm relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 opacity-5 transition-transform group-hover:scale-110">
            <span className="material-symbols-outlined text-9xl">self_improvement</span>
          </div>
          <div className="flex items-center gap-3 mb-4 relative z-10">
            <span className="material-symbols-outlined text-primary text-3xl">spa</span>
            <h3 className="font-bold text-xl text-primary">Mindfulness</h3>
          </div>
          <p className="text-on-surface-variant text-sm mb-6 relative z-10">
            Take 5 minutes to ground yourself. A calm mind improves focus, retention, and academic performance.
          </p>
          <button className="w-full py-3 bg-white text-primary font-bold rounded-xl shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 relative z-10">
            <span className="material-symbols-outlined">play_circle</span>
            Start Breathing Exercise
          </button>
        </div>

        <div className="bg-tertiary-container/20 p-6 rounded-3xl border border-tertiary/20 shadow-sm relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 opacity-5 transition-transform group-hover:scale-110">
            <span className="material-symbols-outlined text-9xl">fitness_center</span>
          </div>
          <div className="flex items-center gap-3 mb-4 relative z-10">
            <span className="material-symbols-outlined text-tertiary text-3xl">health_metrics</span>
            <h3 className="font-bold text-xl text-tertiary">General Health</h3>
          </div>
          <p className="text-on-surface-variant text-sm mb-6 relative z-10">
            A healthy body supports a healthy mind. Ensure you're getting 7+ hours of sleep and staying hydrated.
          </p>
          <button className="w-full py-3 bg-white text-tertiary font-bold rounded-xl shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 relative z-10">
            <span className="material-symbols-outlined">directions_walk</span>
            View Wellness Guides
          </button>
        </div>
      </div>

      {/* Counselor Widget */}
      <div className="col-span-12 lg:col-span-4 bg-surface-container-low p-6 rounded-3xl border border-outline-variant/50 shadow-sm relative overflow-hidden">
        <div className="absolute right-0 top-0 w-32 h-32 bg-secondary/10 rounded-bl-full -z-0"></div>
        <div className="flex items-center gap-3 mb-4 relative z-10">
          <div className="w-10 h-10 bg-secondary-container text-on-secondary-container rounded-full flex items-center justify-center">
            <span className="material-symbols-outlined">support_agent</span>
          </div>
          <h3 className="font-bold text-lg text-on-surface">Campus Counselor</h3>
        </div>
        
        <div className="space-y-4 relative z-10">
          <div>
            <p className="text-xs text-on-surface-variant uppercase tracking-wider font-semibold mb-1">Available Hours</p>
            <p className="text-sm font-medium">Mon - Fri, 9:00 AM - 5:00 PM</p>
          </div>
          
          <div>
            <p className="text-xs text-on-surface-variant uppercase tracking-wider font-semibold mb-1">Contact</p>
            <div className="flex flex-col gap-2">
              <a href="tel:+919876543210" className="flex items-center gap-2 text-sm text-secondary font-bold hover:underline">
                <span className="material-symbols-outlined text-base">call</span>
                +91 98765 43210
              </a>
              <a href="mailto:counselor@weschool.edu" className="flex items-center gap-2 text-sm text-secondary font-bold hover:underline">
                <span className="material-symbols-outlined text-base">mail</span>
                counselor@weschool.edu
              </a>
            </div>
          </div>
          
          <button className="w-full py-3 mt-2 bg-secondary text-on-secondary font-bold rounded-xl shadow-md hover:scale-[0.98] transition-transform flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">calendar_month</span>
            Book Appointment
          </button>
        </div>
      </div>
    </>
  );
}

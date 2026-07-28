import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import Link from "next/link";
import DailyQuote from "@/components/DailyQuote";
import PrivacyPopup from "@/components/PrivacyPopup";
import MoodPopup from "@/components/MoodPopup";

export default async function StudentDashboard() {
  const cookieStore = await cookies();
  const studentId = cookieStore.get("juno_mock_session")?.value;

  if (!studentId) {
    redirect("/login");
  }

  const supabase = await createClient();

  // Fetch student state
  let { data: student, error } = await supabase
    .from("students")
    .select("*")
    .eq("id", studentId)
    .single();

  if (!student) {
    redirect("/login"); // For Phase 2, mock students are generated via seed.sql
  }

  // If the engine flagged them, show the modal overlay
  const showAssessmentModal = student.needs_assessment === true;

  // Check if a mood was logged today
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const { data: todaysMood } = await supabase
    .from("daily_moods")
    .select("id")
    .eq("student_id", studentId)
    .gte("created_at", today.toISOString())
    .limit(1)
    .single();

  const hasLoggedMoodToday = !!todaysMood;

  return (
    <div className="flex min-h-screen bg-surface-bright text-on-surface relative">
      <PrivacyPopup />
      <MoodPopup studentId={studentId} hasLoggedToday={hasLoggedMoodToday} />

      {/* SideNavBar */}
      <aside className="w-64 fixed left-0 top-0 h-screen bg-surface-container-low border-r border-outline-variant flex flex-col p-2 z-50">
        <div className="px-4 py-8">
          <h1 className="text-3xl font-bold text-primary tracking-tight">memor</h1>
          <p className="text-on-surface-variant text-xs uppercase tracking-widest mt-1">
            Restorative Clarity
          </p>
        </div>
        <nav className="flex-1 space-y-2 mt-4 px-2">
          <Link href="/student" className="flex items-center gap-3 bg-primary-container text-on-primary-container rounded-xl px-4 py-3">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="font-medium">Dashboard</span>
          </Link>
          <Link href="/privacy-policy" className="flex items-center gap-3 hover:bg-surface-container text-on-surface-variant rounded-xl px-4 py-3 mt-auto mb-2">
            <span className="material-symbols-outlined">shield</span>
            <span className="font-medium text-sm">Privacy</span>
          </Link>
          <Link href="/login" className="flex items-center gap-3 hover:bg-surface-container text-on-surface-variant rounded-xl px-4 py-3 mt-auto mb-2">
            <span className="material-symbols-outlined">logout</span>
            <span className="font-medium text-sm">Switch Account</span>
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="ml-64 flex-1 p-10">
        <header className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-3xl font-bold text-on-surface">Welcome back, {student.name}</h2>
            <div className="flex items-center gap-2 mt-2">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <p className="text-on-surface-variant text-sm">Juno LMS Sync: Active ({student.major})</p>
            </div>
          </div>
        </header>

        <DailyQuote />

        <div className="grid grid-cols-12 gap-6">
          {/* Mood Trend & Wellness (Mocked static for UI) */}
          <div className="col-span-12 glass-card p-6 rounded-3xl shadow-sm border border-outline-variant/30">
            <h3 className="text-sm font-semibold text-on-surface-variant uppercase mb-6">Weekly Mood Trend</h3>
            <div className="h-48 flex items-end justify-between px-2 gap-2">
              {/* Just visual bars for the demo */}
              {[40, 60, 30, 20, 80, 90, 70].map((h, i) => (
                <div key={i} className="w-full bg-primary-container rounded-t-lg opacity-80 transition-all hover:opacity-100" style={{ height: `${h}%` }}></div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* The Clinical Trigger Modal */}
      {showAssessmentModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-surface-container-lowest p-8 rounded-3xl max-w-md w-full shadow-2xl border border-outline-variant text-center">
            <div className="mx-auto w-16 h-16 bg-primary-fixed rounded-full flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-primary text-3xl">psychology_alt</span>
            </div>
            <h3 className="text-2xl font-bold text-on-surface mb-4">Let's check in.</h3>
            <p className="text-on-surface-variant mb-8">
              We noticed a dip in your metrics this week, and you've been feeling down. Let's take a 2-minute check-in.
            </p>
            <Link
              href="/assessment-general"
              className="block w-full py-3 px-4 bg-primary text-on-primary rounded-xl font-medium hover:bg-primary/90 transition-colors shadow-sm"
            >
              Start Check-in
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

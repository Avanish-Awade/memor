import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import Link from "next/link";
import DailyQuote from "@/components/DailyQuote";
import PrivacyPopup from "@/components/PrivacyPopup";
import MoodPopup from "@/components/MoodPopup";
import GuidedTour from "@/components/GuidedTour";
import WellnessSections from "@/components/WellnessSections";
import RechartsMoodTrend from "@/components/RechartsMoodTrend";
import VoluntaryAssessments from "@/components/VoluntaryAssessments";
import { decrypt } from "@/utils/crypto";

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
    redirect("/login"); 
  }

  // Decrypt name
  const decryptedName = decrypt(student.name);

  // Fetch recent assessments to calculate cooldowns
  const { data: recentAssessments } = await supabase
    .from("assessments")
    .select("questionnaire_type, created_at")
    .eq("student_id", studentId)
    .order("created_at", { ascending: false });

  let ghqCooldownActive = false;
  let dassCooldownActive = false;
  
  if (recentAssessments) {
    const latestGHQ = recentAssessments.find((a: any) => a.questionnaire_type === "TIER_2_GENERAL");
    if (latestGHQ) {
      const daysSinceGHQ = (new Date().getTime() - new Date(latestGHQ.created_at).getTime()) / (1000 * 3600 * 24);
      ghqCooldownActive = daysSinceGHQ < 3;
    }

    const latestDASS = recentAssessments.find((a: any) => a.questionnaire_type === "TIER_3_SPECIFIC");
    if (latestDASS) {
      const daysSinceDASS = (new Date().getTime() - new Date(latestDASS.created_at).getTime()) / (1000 * 3600 * 24);
      dassCooldownActive = daysSinceDASS < 7;
    }
  }

  // If the engine flagged them, show the modal overlay (only if GHQ cooldown is NOT active)
  const showAssessmentModal = student.needs_assessment === true && !ghqCooldownActive;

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
      <GuidedTour />

      {/* SideNavBar (Desktop) */}
      <aside className="w-64 fixed left-0 top-0 h-screen bg-surface-container-low border-r border-outline-variant flex-col p-2 z-50 hidden md:flex">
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
          <Link href="/faq" className="flex items-center gap-3 hover:bg-surface-container text-on-surface-variant rounded-xl px-4 py-3 mb-2">
            <span className="material-symbols-outlined">help</span>
            <span className="font-medium text-sm">FAQ</span>
          </Link>
          <Link href="/login" className="flex items-center gap-3 hover:bg-surface-container text-on-surface-variant rounded-xl px-4 py-3 mb-2">
            <span className="material-symbols-outlined">logout</span>
            <span className="font-medium text-sm">Switch Account</span>
          </Link>
        </nav>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-surface-container-lowest border-t border-outline-variant/30 flex justify-around items-center p-3 z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <Link href="/student" className="flex flex-col items-center text-primary">
          <span className="material-symbols-outlined">dashboard</span>
          <span className="text-[10px] font-medium mt-1">Dashboard</span>
        </Link>
        <Link href="/privacy-policy" className="flex flex-col items-center text-on-surface-variant hover:text-primary transition-colors">
          <span className="material-symbols-outlined">shield</span>
          <span className="text-[10px] font-medium mt-1">Privacy</span>
        </Link>
        <Link href="/faq" className="flex flex-col items-center text-on-surface-variant hover:text-primary transition-colors">
          <span className="material-symbols-outlined">help</span>
          <span className="text-[10px] font-medium mt-1">FAQ</span>
        </Link>
        <Link href="/login" className="flex flex-col items-center text-on-surface-variant hover:text-primary transition-colors">
          <span className="material-symbols-outlined">logout</span>
          <span className="text-[10px] font-medium mt-1">Switch</span>
        </Link>
      </nav>

      {/* Main Content */}
      <main className="md:ml-64 flex-1 p-5 md:p-10 pb-24 md:pb-10">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-on-surface">Welcome back, {decryptedName}</h2>
            <div className="flex items-center gap-2 mt-2">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <p className="text-on-surface-variant text-sm">Juno LMS Sync: Active</p>
            </div>
          </div>
        </header>

        <DailyQuote />

        <div className="grid grid-cols-12 gap-6 mt-8">
          <WellnessSections />
          <RechartsMoodTrend />
        </div>

        <VoluntaryAssessments 
          ghqCooldownActive={ghqCooldownActive} 
          dassCooldownActive={dassCooldownActive} 
        />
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

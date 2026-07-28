import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

// Configurable Constants for Tier 1 Triage
const MOOD_THRESHOLD = 2; // Score <= 2 is a "negative" mood
const CONSECUTIVE_MOODS_NEEDED = 3;
const ATTENDANCE_THRESHOLD = 60; // < 60%
const ACADEMIC_THRESHOLD = 60; // < 60%

export async function POST(req: Request) {
  try {
    const { student_id } = await req.json();
    if (!student_id) return NextResponse.json({ error: "Missing student_id" }, { status: 400 });

    const supabase = await createClient();

    // 1. Check Mood History
    const { data: moods } = await supabase
      .from("daily_moods")
      .select("score")
      .eq("student_id", student_id)
      .order("created_at", { ascending: false })
      .limit(CONSECUTIVE_MOODS_NEEDED);

    let hasBadMoodTrend = false;
    if (moods && moods.length === CONSECUTIVE_MOODS_NEEDED) {
      hasBadMoodTrend = moods.every((m) => m.score <= MOOD_THRESHOLD);
    }

    // 2. Check Juno Metrics
    const { data: junoMetrics } = await supabase
      .from("juno_metrics")
      .select("attendance_percentage, academic_score")
      .eq("student_id", student_id)
      .order("logged_at", { ascending: false })
      .limit(1)
      .single();

    const hasBadAttendance = junoMetrics && junoMetrics.attendance_percentage < ATTENDANCE_THRESHOLD;
    const hasBadAcademics = junoMetrics && junoMetrics.academic_score < ACADEMIC_THRESHOLD;

    // 3. Triage Evaluation (Trigger if any 2 of the 3 are true)
    let negativeMetricsCount = 0;
    if (hasBadMoodTrend) negativeMetricsCount++;
    if (hasBadAttendance) negativeMetricsCount++;
    if (hasBadAcademics) negativeMetricsCount++;

    const triggersTier2 = negativeMetricsCount >= 2;

    if (triggersTier2) {
      // Update student to show the modal!
      await supabase
        .from("students")
        .update({ needs_assessment: true })
        .eq("id", student_id);

      console.log(`[MEMOR ENGINE] Triaged Tier 2 Trigger for student ${student_id}`);
    } else {
        console.log(`[MEMOR ENGINE] Evaluated student ${student_id}, stable. (Negative metrics: ${negativeMetricsCount})`);
    }

    return NextResponse.json({ success: true, triggersTier2 });
  } catch (error) {
    console.error("[MEMOR ENGINE] Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

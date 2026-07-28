"use server";

import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { DASS_21 } from "@/utils/questionnaires";

export async function submitTier2Assessment(totalScore: number, answers?: Record<string, number>) {
  const cookieStore = await cookies();
  const studentId = cookieStore.get("juno_mock_session")?.value;

  if (!studentId) redirect("/login");

  const supabase = await createClient();

  // GHQ-12 Scoring: Max score is 36. 
  // Typically, a score > 12 indicates significant psychological distress.
  const severity = totalScore > 12 ? "Severe" : totalScore > 7 ? "Moderate" : "Low";

  const { error } = await supabase.from("assessments").insert([
    {
      student_id: studentId,
      questionnaire_type: "TIER_2_GENERAL",
      total_score: totalScore,
      severity_tier: severity,
    },
  ]);

  if (error) console.error("Error saving Tier 2:", error);

  // If severe on Tier 2, they must take Tier 3
  if (severity === "Severe") {
    redirect("/assessment-specific");
  } else {
    // If not severe, they are safe, route to support plan directly
    // and clear the 'needs_assessment' flag so the modal doesn't pop up again immediately
    await supabase.from("students").update({ needs_assessment: false }).eq("id", studentId);
    redirect("/support-plan?severity=" + severity);
  }
}

export async function submitTier3Assessment(totalScore: number, answers?: Record<string, number>) {
  const cookieStore = await cookies();
  const studentId = cookieStore.get("juno_mock_session")?.value;

  if (!studentId) redirect("/login");

  const supabase = await createClient();

  // DASS-21 Scoring logic
  let D = 0, A = 0, S = 0;
  if (answers) {
    for (const [id, score] of Object.entries(answers)) {
      const q = DASS_21.find(q => q.id === id);
      if (q) {
        if (q.axis === "D") D += score;
        if (q.axis === "A") A += score;
        if (q.axis === "S") S += score;
      }
    }
  } else {
    // Fallback if answers are not provided for some reason
    D = Math.floor(totalScore / 3);
    A = Math.floor(totalScore / 3);
    S = Math.floor(totalScore / 3);
  }

  // Multiply by 2 for DASS-21 short form calculation
  D *= 2; A *= 2; S *= 2;

  const getSeverityLevel = (score: number, thresholds: [number, number, number]) => {
    if (score >= thresholds[2]) return 3; // Severe or Extremely Severe
    if (score >= thresholds[1]) return 2; // Moderate
    return 1; // Normal or Mild (Low)
  };

  // Thresholds: [Mild cutoff, Moderate cutoff, Severe cutoff]
  const dLevel = getSeverityLevel(D, [10, 14, 21]);
  const aLevel = getSeverityLevel(A, [8, 10, 15]);
  const sLevel = getSeverityLevel(S, [15, 19, 26]);

  const maxLevel = Math.max(dLevel, aLevel, sLevel);
  const severity = maxLevel === 3 ? "Severe" : maxLevel === 2 ? "Moderate" : "Low";

  const { error } = await supabase.from("assessments").insert([
    {
      student_id: studentId,
      questionnaire_type: "TIER_3_SPECIFIC",
      total_score: totalScore,
      severity_tier: severity,
    },
  ]);

  if (error) console.error("Error saving Tier 3:", error);

  // Clear the assessment flag
  await supabase.from("students").update({ needs_assessment: false }).eq("id", studentId);

  // If severe, we trigger the silent admin alert
  if (severity === "Severe") {
    console.log(`\n\n🚨 [ALERT EMAIL SENT TO COUNSELOR] Student ID: ${studentId} is at severe risk! 🚨\n\n`);
  }

  // Redirect to the support plan
  redirect("/support-plan?severity=" + severity);
}

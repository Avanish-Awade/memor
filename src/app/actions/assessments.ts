"use server";

import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function submitTier2Assessment(totalScore: number) {
  const cookieStore = await cookies();
  const studentId = cookieStore.get("juno_mock_session")?.value;

  if (!studentId) redirect("/login");

  const supabase = await createClient();

  // Simple scoring logic for MVP (e.g., max score is 12, > 6 is severe)
  // The General Questionnaire has different subscales, but for MVP demo we'll use a flat total score
  const severity = totalScore > 6 ? "Severe" : totalScore > 3 ? "Moderate" : "Low";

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

export async function submitTier3Assessment(totalScore: number) {
  const cookieStore = await cookies();
  const studentId = cookieStore.get("juno_mock_session")?.value;

  if (!studentId) redirect("/login");

  const supabase = await createClient();

  // Simple scoring logic for DASS-21 (max 27 for MVP demo)
  const severity = totalScore >= 15 ? "Severe" : totalScore >= 10 ? "Moderate" : "Low";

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

"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

export async function resetTriageState(studentId: string) {
  const supabase = await createClient();

  // 1. Delete assessments for this student
  await supabase.from("assessments").delete().eq("student_id", studentId);

  // 2. Delete daily moods for this student
  await supabase.from("daily_moods").delete().eq("student_id", studentId);

  // 3. Reset needs_assessment flag
  await supabase.from("students").update({ needs_assessment: false }).eq("id", studentId);

  revalidatePath("/admin");
}

export async function triggerJunoDrop(studentId: string) {
  const supabase = await createClient();
  await supabase.from("students").update({ needs_assessment: true }).eq("id", studentId);
  revalidatePath("/admin");
}

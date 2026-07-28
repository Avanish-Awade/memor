"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

export async function logMood(studentId: string, score: number) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("daily_moods")
    .insert([{ student_id: studentId, score }]);

  if (error) {
    console.error("Error logging mood:", error);
    throw new Error("Failed to log mood.");
  }

  // Also trigger the engine logic to check if they now need an assessment
  // In a real app we might call the internal API or use a webhook.
  // For this MVP, we can directly invoke the logic here or call the absolute URL.
  try {
    // Determine the base URL dynamically or fallback to localhost
    const baseUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL 
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` 
      : "http://localhost:3000";
      
    await fetch(`${baseUrl}/api/memor-engine`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ student_id: studentId }),
    });
  } catch (e) {
    console.error("Failed to trigger engine:", e);
  }

  // Revalidate the student page to potentially show the modal
  revalidatePath("/student");
}

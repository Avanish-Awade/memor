import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function POST(req: Request) {
  try {
    const { student_id } = await req.json();
    if (!student_id) return NextResponse.json({ error: "Missing student_id" }, { status: 400 });

    const supabase = await createClient();

    // 1. Inject bad LMS data (Attendance: 40%, Academics: 50%)
    const { error: junoError } = await supabase.from("juno_metrics").insert([
      {
        student_id,
        attendance_percentage: 40,
        academic_score: 50,
      },
    ]);

    if (junoError) throw junoError;

    // 2. Inject bad mood data so the engine definitely triggers in the demo
    // The demo needs a quick path, so we force 3 bad moods right now.
    const badMoods = [
        { student_id, score: 2 },
        { student_id, score: 1 },
        { student_id, score: 2 }
    ];
    await supabase.from("daily_moods").insert(badMoods);

    // 3. Trigger the Memor Engine algorithm
    const baseUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL 
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` 
      : "http://localhost:3000";

    await fetch(`${baseUrl}/api/memor-engine`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ student_id }),
    });

    console.log(`[JUNO SIMULATOR] Fired webhook and injected bad data for ${student_id}`);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[JUNO SIMULATOR] Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

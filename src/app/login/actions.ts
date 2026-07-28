"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { MOCK_STUDENT_ID } from "@/utils/constants";

// For the hackathon/MVP demo, we are mocking the Juno LMS SSO.
// We will use a hardcoded student ID that we will also insert into the database.

export async function loginWithJuno(formData: FormData) {
  const cookieStore = await cookies();
  const studentId = formData.get("student_id") as string || MOCK_STUDENT_ID;
  
  // Set a mock session cookie
  cookieStore.set("juno_mock_session", studentId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7, // 1 week
    path: "/",
  });

  // Redirect to the student dashboard
  redirect("/student");
}

export async function logout() {
    const cookieStore = await cookies();
    cookieStore.delete("juno_mock_session");
    redirect("/login");
}

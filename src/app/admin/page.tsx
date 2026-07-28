import { createClient } from "@/utils/supabase/server";
import { resetTriageState } from "./actions";
import { decrypt } from "@/utils/crypto";
import Link from "next/link";

export default async function AdminDashboard() {
  const supabase = await createClient();

  const { data: students } = await supabase
    .from("students")
    .select(`
      id,
      name,
      phone_number,
      needs_assessment,
      assessments ( severity_tier, questionnaire_type, total_score )
    `)
    .order("created_at", { ascending: false });

  // Filter ONLY severe students
  const severeStudents = students?.filter((student) => {
    const assessments = Array.isArray(student.assessments) ? student.assessments : [];
    return assessments.some(a => a.severity_tier === "Severe");
  }) || [];

  return (
    <div className="flex min-h-screen bg-surface-bright text-on-surface relative">
      <aside className="w-64 fixed left-0 top-0 h-screen bg-inverse-surface text-inverse-on-surface border-r border-outline/20 flex-col p-2 z-50 hidden md:flex">
        <div className="px-4 py-8">
          <h1 className="text-3xl font-bold tracking-tight text-error">memor</h1>
          <p className="text-xs uppercase tracking-widest mt-1 opacity-70 text-error-container">Critical Alert Portal</p>
        </div>
        <nav className="flex-1 space-y-2 mt-4 px-2">
          <div className="flex items-center gap-3 bg-error/20 text-error rounded-xl px-4 py-3 border border-error/50">
            <span className="material-symbols-outlined">warning</span>
            <span className="font-bold">Active Alerts ({severeStudents.length})</span>
          </div>
        </nav>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-inverse-surface border-t border-outline/20 flex justify-around items-center p-3 z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <div className="flex flex-col items-center text-error">
          <span className="material-symbols-outlined">warning</span>
          <span className="text-[10px] font-medium mt-1">Alerts ({severeStudents.length})</span>
        </div>
        <Link href="/login" className="flex flex-col items-center text-inverse-on-surface/70 hover:text-inverse-on-surface transition-colors">
          <span className="material-symbols-outlined">logout</span>
          <span className="text-[10px] font-medium mt-1">Logout</span>
        </Link>
      </nav>

      <main className="md:ml-64 flex-1 p-4 md:p-8 pb-24 md:pb-8 bg-error-container/5">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 border-b border-error/20 pb-6">
          <div>
            <h2 className="text-3xl font-bold text-error flex items-center gap-3">
              <span className="material-symbols-outlined text-4xl animate-pulse">emergency</span>
              Immediate Action Required
            </h2>
            <p className="text-on-surface-variant text-sm mt-2 max-w-2xl">
              The following students have triggered a SEVERE risk alert on their recent clinical check-in. Please contact them immediately. To protect student privacy, only critical alerts are shown, and all general analytics have been disabled.
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-8">
          <div className="bg-white rounded-3xl shadow-xl border-2 border-error overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-error animate-pulse"></div>
            <div className="p-6 border-b border-error/20 bg-error-container/10 flex justify-between items-center">
              <h3 className="font-bold text-xl text-error">Critical Caseload</h3>
              <span className="px-4 py-1 bg-error text-on-error rounded-full text-sm font-bold shadow-md">
                {severeStudents.length} Students
              </span>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-lowest text-on-surface-variant text-sm uppercase tracking-wider">
                    <th className="p-4 font-semibold">Decrypted Name</th>
                    <th className="p-4 font-semibold">Decrypted Contact</th>
                    <th className="p-4 font-semibold">Alert Trigger</th>
                    <th className="p-4 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/50">
                  {severeStudents.map((student) => {
                    const decryptedName = decrypt(student.name);
                    const decryptedPhone = decrypt(student.phone_number);

                    return (
                      <tr key={student.id} className="transition-colors hover:bg-error-container/5">
                        <td className="p-4">
                          <div className="font-bold text-on-surface text-lg">{decryptedName}</div>
                        </td>
                        <td className="p-4">
                          <a href={`tel:${decryptedPhone}`} className="flex items-center gap-2 text-primary font-bold hover:underline">
                            <span className="material-symbols-outlined text-sm">call</span>
                            {decryptedPhone}
                          </a>
                        </td>
                        <td className="p-4">
                          <span className="text-error font-bold text-sm flex items-center gap-1">
                            <span className="material-symbols-outlined text-base">report</span>
                            Clinical DASS-21 Severe
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <form>
                            <input type="hidden" name="studentId" value={student.id} />
                            <button 
                              formAction={async (fd) => { "use server"; await resetTriageState(fd.get("studentId") as string) }} 
                              className="px-4 py-2 bg-surface-container-high text-on-surface hover:bg-outline-variant/30 rounded-xl text-sm font-bold transition-colors"
                              title="Dismiss after action is taken"
                            >
                              Dismiss Alert
                            </button>
                          </form>
                        </td>
                      </tr>
                    );
                  })}
                  
                  {severeStudents.length === 0 && (
                    <tr>
                      <td colSpan={4} className="p-12 text-center text-on-surface-variant">
                        <span className="material-symbols-outlined text-6xl text-primary/30 mb-4 block">check_circle</span>
                        <p className="text-lg font-medium">No severe alerts active.</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

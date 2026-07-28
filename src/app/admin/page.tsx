import { createClient } from "@/utils/supabase/server";
import { resetTriageState, triggerJunoDrop } from "./actions";
import DailyQuote from "@/components/DailyQuote";

export default async function AdminDashboard() {
  const supabase = await createClient();

  const { data: students } = await supabase
    .from("students")
    .select(`
      id,
      name,
      major,
      needs_assessment,
      juno_metrics ( attendance_percentage, academic_score ),
      assessments ( severity_tier, questionnaire_type, total_score )
    `)
    .order("created_at", { ascending: false });

  // Compute stats for charts
  const majorStats = students?.reduce((acc: any, curr) => {
    const major = curr.major;
    const hasSevere = curr.assessments?.some((a: any) => a.severity_tier === "Severe");
    const hasModerate = curr.assessments?.some((a: any) => a.severity_tier === "Moderate");
    
    if (!acc[major]) {
      acc[major] = { major, Safe: 0, Moderate: 0, Severe: 0 };
    }
    
    if (hasSevere) acc[major].Severe++;
    else if (hasModerate) acc[major].Moderate++;
    else acc[major].Safe++;
    
    return acc;
  }, {}) || {};

  const chartData = Object.values(majorStats);

  return (
    <div className="flex min-h-screen bg-surface-bright text-on-surface relative">
      <aside className="w-64 fixed left-0 top-0 h-screen bg-inverse-surface text-inverse-on-surface border-r border-outline/20 flex flex-col p-2 z-50">
        <div className="px-4 py-8">
          <h1 className="text-3xl font-bold tracking-tight">memor</h1>
          <p className="text-xs uppercase tracking-widest mt-1 opacity-70">Counselor Portal</p>
        </div>
        <nav className="flex-1 space-y-2 mt-4 px-2">
          <div className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3">
            <span className="material-symbols-outlined">analytics</span>
            <span className="font-medium">Risk Heatmap</span>
          </div>
        </nav>
      </aside>

      <main className="ml-64 flex-1 p-10">
        <header className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-3xl font-bold text-on-surface">Campus Risk Overview</h2>
            <p className="text-on-surface-variant text-sm mt-1">Real-time triage from Juno LMS and self-reports.</p>
          </div>
        </header>

        <DailyQuote />

        <div className="grid grid-cols-1 gap-8">
          <div className="bg-surface-container-lowest rounded-3xl shadow-sm border border-outline-variant p-6">
            <h3 className="font-bold text-lg mb-6">Mental Health Severity by Program</h3>
            <div className="w-full h-[300px] flex items-end gap-6 border-b border-outline-variant/30 pb-4 px-4 relative">
              {chartData.length === 0 && <p className="text-on-surface-variant m-auto">No data available. Run the seed script.</p>}
              {chartData.map((d: any, idx) => {
                const total = d.Safe + d.Moderate + d.Severe;
                const safeH = total ? (d.Safe / total) * 200 : 0;
                const modH = total ? (d.Moderate / total) * 200 : 0;
                const sevH = total ? (d.Severe / total) * 200 : 0;
                
                return (
                  <div key={idx} className="flex flex-col items-center flex-1 h-[200px] justify-end group relative">
                    <div className="w-full max-w-[60px] flex flex-col justify-end h-full">
                      <div style={{ height: `${sevH}px` }} className="bg-error w-full rounded-t-sm transition-all hover:opacity-80" title={`Severe: ${d.Severe}`} />
                      <div style={{ height: `${modH}px` }} className="bg-tertiary w-full transition-all hover:opacity-80" title={`Moderate: ${d.Moderate}`} />
                      <div style={{ height: `${safeH}px` }} className="bg-primary-container w-full transition-all hover:opacity-80" title={`Safe: ${d.Safe}`} />
                    </div>
                    <span className="text-xs text-on-surface-variant mt-3 text-center truncate w-full max-w-[80px]" title={d.major}>{d.major}</span>
                  </div>
                );
              })}
            </div>
            <div className="flex gap-6 mt-4 px-4 text-xs font-medium text-on-surface-variant">
              <div className="flex items-center gap-2"><div className="w-3 h-3 bg-error rounded-full"></div> Severe</div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 bg-tertiary rounded-full"></div> Moderate</div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 bg-primary-container rounded-full"></div> Safe</div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-sm border border-outline-variant overflow-hidden">
            <div className="p-6 border-b border-outline-variant bg-surface-container-lowest">
              <h3 className="font-bold text-lg">Active Student Caseload</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low text-on-surface-variant text-sm uppercase tracking-wider">
                    <th className="p-4 font-semibold">Student</th>
                    <th className="p-4 font-semibold">Academics</th>
                    <th className="p-4 font-semibold">Attendance</th>
                    <th className="p-4 font-semibold">Triage Status</th>
                    <th className="p-4 font-semibold">Demo Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/50">
                  {students?.map((student) => {
                    const latestMetrics = Array.isArray(student.juno_metrics) && student.juno_metrics.length > 0 ? student.juno_metrics[0] : null;
                    const assessments = Array.isArray(student.assessments) ? student.assessments : [];
                    const hasSevere = assessments.some(a => a.severity_tier === "Severe");

                    return (
                      <tr key={student.id} className={`transition-colors hover:bg-surface-container-low/50 ${hasSevere ? "bg-error-container/10 border-l-4 border-l-error" : ""}`}>
                        <td className="p-4">
                          <div className="font-medium text-on-surface">{student.name}</div>
                          <div className="text-xs text-on-surface-variant">{student.major}</div>
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-bold ${latestMetrics?.academic_score < 60 ? 'bg-error-container text-error' : 'bg-surface-container-high text-on-surface-variant'}`}>{latestMetrics?.academic_score || 100}%</span>
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-bold ${latestMetrics?.attendance_percentage < 60 ? 'bg-error-container text-error' : 'bg-surface-container-high text-on-surface-variant'}`}>{latestMetrics?.attendance_percentage || 100}%</span>
                        </td>
                        <td className="p-4">
                          {hasSevere ? <span className="text-error font-bold text-sm">Priority Clinical Risk</span> : student.needs_assessment ? <span className="text-primary font-bold text-sm">Assessment Pending</span> : <span className="text-secondary font-bold text-sm">Stable</span>}
                        </td>
                        <td className="p-4">
                          <form className="flex gap-2">
                            <input type="hidden" name="studentId" value={student.id} />
                            <button formAction={async (fd) => { "use server"; await triggerJunoDrop(fd.get("studentId") as string) }} className="p-2 bg-error/10 text-error hover:bg-error/20 rounded-lg text-xs font-bold" title="Trigger Drop">Trigger Drop</button>
                            <button formAction={async (fd) => { "use server"; await resetTriageState(fd.get("studentId") as string) }} className="p-2 bg-surface-container-high text-on-surface hover:bg-outline-variant/30 rounded-lg text-xs font-bold" title="Reset Demo">Reset</button>
                          </form>
                        </td>
                      </tr>
                    );
                  })}
                  {!students?.length && <tr><td colSpan={5} className="p-8 text-center text-on-surface-variant italic">No students in database. Run the SQL schema and insert a mock student!</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

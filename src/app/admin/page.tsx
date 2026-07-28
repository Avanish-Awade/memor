import { createClient } from "@/utils/supabase/server";
import DemoTrigger from "./DemoTrigger";
import { MOCK_STUDENT_ID } from "@/utils/constants";

export default async function AdminDashboard() {
  // Disable caching for this route so we always see fresh data in the demo
  const supabase = await createClient();

  // Fetch all students and their latest assessments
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

  return (
    <div className="flex min-h-screen bg-surface-bright text-on-surface">
      {/* SideNavBar */}
      <aside className="w-64 fixed left-0 top-0 h-screen bg-inverse-surface text-inverse-on-surface border-r border-outline/20 flex flex-col p-2 z-50">
        <div className="px-4 py-8">
          <h1 className="text-3xl font-bold tracking-tight">memor</h1>
          <p className="text-xs uppercase tracking-widest mt-1 opacity-70">
            Counselor Portal
          </p>
        </div>
        <nav className="flex-1 space-y-2 mt-4 px-2">
          <div className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3">
            <span className="material-symbols-outlined">analytics</span>
            <span className="font-medium">Risk Heatmap</span>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="ml-64 flex-1 p-10">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-bold text-on-surface">Campus Risk Overview</h2>
            <p className="text-on-surface-variant text-sm mt-1">Real-time triage from Juno LMS and self-reports.</p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl shadow-sm border border-outline-variant overflow-hidden">
              <div className="p-6 border-b border-outline-variant bg-surface-container-lowest">
                <h3 className="font-bold text-lg">Active Student Caseload</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-container-low text-on-surface-variant text-sm uppercase tracking-wider">
                      <th className="p-4 font-semibold">Student</th>
                      <th className="p-4 font-semibold">Juno Academics</th>
                      <th className="p-4 font-semibold">Juno Attendance</th>
                      <th className="p-4 font-semibold">Triage Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/50">
                    {students?.map((student) => {
                      // Extract latest metrics
                      const latestMetrics = Array.isArray(student.juno_metrics) && student.juno_metrics.length > 0 
                        ? student.juno_metrics[0] 
                        : null;
                      
                      // Extract severe assessments
                      const assessments = Array.isArray(student.assessments) ? student.assessments : [];
                      const hasSevere = assessments.some(a => a.severity_tier === "Severe");
                      
                      const isTargetMockStudent = student.id === MOCK_STUDENT_ID;

                      return (
                        <tr 
                          key={student.id} 
                          className={`
                            transition-colors hover:bg-surface-container-low/50
                            ${hasSevere ? "bg-error-container/30 border-l-4 border-l-error" : ""}
                          `}
                        >
                          <td className="p-4">
                            <div className="font-medium text-on-surface flex items-center gap-2">
                              {student.name}
                              {hasSevere && <span className="material-symbols-outlined text-error text-sm">warning</span>}
                            </div>
                            <div className="text-xs text-on-surface-variant">{student.major}</div>
                          </td>
                          <td className="p-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${latestMetrics?.academic_score < 60 ? 'bg-error-container text-error' : 'bg-surface-container-high text-on-surface-variant'}`}>
                              {latestMetrics?.academic_score || 100}%
                            </span>
                          </td>
                          <td className="p-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${latestMetrics?.attendance_percentage < 60 ? 'bg-error-container text-error' : 'bg-surface-container-high text-on-surface-variant'}`}>
                              {latestMetrics?.attendance_percentage || 100}%
                            </span>
                          </td>
                          <td className="p-4">
                            {hasSevere ? (
                              <span className="text-error font-bold text-sm">Priority Clinical Risk</span>
                            ) : student.needs_assessment ? (
                              <span className="text-primary font-bold text-sm">Assessment Pending</span>
                            ) : (
                              <span className="text-secondary font-bold text-sm">Stable</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                    
                    {!students?.length && (
                      <tr>
                        <td colSpan={4} className="p-8 text-center text-on-surface-variant italic">
                          No students in database. Run the SQL schema and insert a mock student!
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
             <DemoTrigger />
          </div>

        </div>
      </main>
    </div>
  );
}

import { loginWithJuno } from "./actions";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-surface-bright flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-4xl font-extrabold text-primary">
          memor
        </h2>
        <p className="mt-2 text-center text-sm text-on-surface-variant">
          Mock SSO portal for the Memor MVP demo.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-surface-container-lowest py-8 px-4 shadow-sm sm:rounded-3xl border border-outline-variant/30 sm:px-10">
          <form action={loginWithJuno} className="space-y-6">
            <div>
              <label htmlFor="student_id" className="block text-sm font-medium text-on-surface mb-2">
                Select Demo Account
              </label>
              <select
                id="student_id"
                name="student_id"
                className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-3 text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none"
              >
                <option value="11111111-1111-1111-1111-111111111111">Student A (Stable - PGDM)</option>
                <option value="22222222-2222-2222-2222-222222222222">Student B (Burnout - PGDM E-Biz)</option>
                <option value="33333333-3333-3333-3333-333333333333">Student C (High Risk - MMS)</option>
              </select>
            </div>
            
            <div>
              <button
                type="submit"
                className="w-full flex justify-center py-3 px-4 rounded-xl shadow-sm text-sm font-bold text-on-primary bg-primary hover:opacity-90 focus:outline-none transition-opacity"
              >
                Login via Juno LMS
              </button>
            </div>
          </form>
          
          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-outline-variant" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-surface-container-lowest text-on-surface-variant font-medium">
                  Demo Notice
                </span>
              </div>
            </div>
            
            <div className="mt-6 text-sm text-on-surface-variant text-center">
              Clicking the button above simulates a seamless authentication jump from the Juno LMS into the Memor wellness platform.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

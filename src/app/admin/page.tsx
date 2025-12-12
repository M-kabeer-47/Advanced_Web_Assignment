export default function AdminPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center p-6 bg-slate-50">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[20%] w-[40%] h-[40%] bg-green-200/40 rounded-full blur-[100px]" />
      </div>

      <main className="relative z-10 w-full max-w-5xl">
        <div className="glass-card rounded-3xl p-12 shadow-2xl">
          <div className="flex flex-col md:flex-row gap-10 items-start">
            {/* Left: Info */}
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-green-700">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                Access Granted
              </div>

              <h1 className="text-4xl font-bold text-slate-900">
                Restricted Admin Area
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed">
                If you are seeing this, the middleware successfully validated
                your
                <code className="mx-1 px-1.5 py-0.5 rounded-md bg-slate-100 border border-slate-200 font-mono text-sm text-slate-800">
                  auth_token
                </code>
                cookie. This route is effectively guarded.
              </p>

              <div className="flex gap-4 pt-4">
                <a
                  href="/home"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-slate-800 hover:-translate-y-0.5"
                >
                  <span>&larr; Return to Dashboard</span>
                </a>
              </div>
            </div>

            {/* Right: Status Card */}
            <div className="w-full md:w-80">
              <div className="rounded-2xl border border-green-200 bg-green-50 p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-12 w-12 rounded-xl bg-green-100 flex items-center justify-center text-green-600">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-green-800 uppercase tracking-wide">
                      Status
                    </p>
                    <p className="text-xl font-bold text-green-600">Verified</p>
                  </div>
                </div>
                <div className="h-px bg-green-200 my-4" />
                <div className="space-y-2 text-sm text-green-700/80">
                  <div className="flex justify-between">
                    <span>Middleware</span>
                    <span className="font-bold">Pass</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Cookie</span>
                    <span className="font-bold">Present</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Latency</span>
                    <span className="font-bold">2ms</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

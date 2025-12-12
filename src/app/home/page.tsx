import GreetForm from "@/components/GreetForm";
import CookieDemo from "@/components/CookieDemo";
import LogoutButton from "@/components/LogoutButton";

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      {/* Decorative BG */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-100 rounded-full blur-[100px] opacity-50 pointer-events-none -z-10" />

      <main className="relative z-10 mx-auto max-w-6xl px-6 py-12 space-y-12">
        {/* Header Section */}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Live Workspace
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
              Console Dashboard
            </h1>
            <p className="max-w-2xl text-lg text-slate-600">
              Manage your session, test server actions, and verify edge
              protections. A unified interface for your application state.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:block px-4 py-2 bg-white rounded-lg border border-slate-200 shadow-sm text-sm">
              <span className="text-slate-400 uppercase text-xs font-bold tracking-wider mr-2">
                Session ID
              </span>
              <span className="font-mono font-semibold text-slate-700">
                #8291-A
              </span>
            </div>
            <LogoutButton />
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Card 1: Greet */}
          <section className="glass-card rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <svg
                className="w-32 h-32"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
              </svg>
            </div>

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-primary-100/50 text-primary-600">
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
                      d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Server Greeting
                  </h2>
                  <p className="text-sm text-slate-500">
                    Test server-side latency
                  </p>
                </div>
              </div>

              <GreetForm />
            </div>
          </section>

          {/* Card 2: Cookies */}
          <section className="glass-card rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <svg
                className="w-32 h-32"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
              </svg>
            </div>

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-secondary-100/50 text-secondary-600">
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
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Access Control
                  </h2>
                  <p className="text-sm text-slate-500">
                    Middleware guardrails
                  </p>
                </div>
              </div>

              <CookieDemo />
            </div>
          </section>
        </div>

        {/* Feature Highlights */}
        <section className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Smart Middleware",
              desc: "Redirects unauthorized users instantly.",
              icon: "⚡",
            },
            {
              title: "Zero Hydration",
              desc: "Server components for max speed.",
              icon: "💧",
            },
            {
              title: "Edge Ready",
              desc: "Deploy anywhere, run everywhere.",
              icon: "🌍",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-2xl mb-3">{item.icon}</div>
              <h3 className="font-bold text-slate-900">{item.title}</h3>
              <p className="text-sm text-slate-500 mt-1">{item.desc}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

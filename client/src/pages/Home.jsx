// client/src/pages/Home.jsx
import { Link, useLocation } from "react-router-dom";

export default function Home() {
  const location = useLocation();

  const quickActions = [
    { label: "Prayer Times", to: "/prayer-times", icon: "🕌" },
    { label: "Announcements", to: "/announcements", icon: "📢" },
    { label: "Events", to: "/events", icon: "📅" },
    { label: "Donate", to: "/donations", icon: "🤲" },
  ];

  // Mock (replace later with API)
  const today = [
    { name: "Fajr", time: "05:40" },
    { name: "Dhuhr", time: "12:30" },
    { name: "Asr", time: "15:45" },
    { name: "Maghrib", time: "17:10" },
    { name: "Isha", time: "18:30" },
    { name: "Jumuah", time: "13:30" },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Phone frame look (centered on desktop, full on mobile) */}
      <div className="mx-auto min-h-screen w-full max-w-md bg-gray-50 shadow-sm">
        {/* Top App Bar */}
        <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b">
          <div className="px-4 pt-3 pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-2xl bg-gray-900 text-white grid place-items-center text-lg">
                  🕌
                </div>
                <div className="leading-tight">
                  <p className="text-sm font-semibold text-gray-900">
                    Mosque App
                  </p>
                  <p className="text-xs text-gray-500">
                    Prayer • Events • Updates
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="px-4 pb-24 pt-4">
          {/* Quick actions (app-style grid) */}
          <section className="mt-4">
            <div className="grid grid-cols-4 gap-3">
              {quickActions.map((a) => (
                <Link
                  key={a.to}
                  to={a.to}
                  className="rounded-2xl bg-white border border-gray-100 p-3 text-center shadow-sm hover:shadow transition"
                >
                  <div className="mx-auto grid h-10 w-10 place-items-center rounded-2xl bg-gray-100 text-lg">
                    {a.icon}
                  </div>
                  <p className="mt-2 text-[11px] font-semibold text-gray-900 leading-tight">
                    {a.label}
                  </p>
                </Link>
              ))}
            </div>
          </section>

          {/* Prayer times card */}
          <section className="mt-4 rounded-3xl bg-white border border-gray-100 p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-gray-900">
                Prayer Times
              </h2>
              <Link
                to="/prayer-times"
                className="text-xs font-medium text-gray-600 hover:underline"
              >
                View all
              </Link>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {today.map((p) => (
                <div
                  key={p.name}
                  className="rounded-2xl bg-gray-50 border border-gray-100 p-4"
                >
                  <p className="text-xs text-gray-500">{p.name}</p>
                  <p className="mt-1 text-lg font-semibold text-gray-900">
                    {p.time}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </main>

        {/* Bottom Tab Bar (mobile app feel) */}
        <nav className="fixed bottom-0 left-0 right-0 z-30">
          <div className="mx-auto w-full max-w-md border-t bg-white">
            <div className="grid grid-cols-5 px-2 py-2">
              <TabItem
                to="/"
                label="Home"
                icon="🏠"
                active={location.pathname === "/"}
              />
              <TabItem
                to="/prayer-times"
                label="Times"
                icon="⏰"
                active={location.pathname.startsWith("/prayer-times")}
              />

              <TabItem
                to="/donations"
                label="Donate"
                icon="🤲"
                active={location.pathname.startsWith("/donations")}
              />
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}

function TabItem({ to, label, icon, active }) {
  return (
    <Link
      to={to}
      className={`flex flex-col items-center justify-center gap-1 rounded-2xl py-2 text-[10px] font-semibold ${
        active ? "text-gray-900" : "text-gray-400"
      }`}
    >
      <span className={`text-lg ${active ? "" : "opacity-70"}`}>{icon}</span>
      <span>{label}</span>
    </Link>
  );
}

// client/src/pages/PrayerTimes.jsx
import { Link, useLocation } from "react-router-dom";

export default function PrayerTimes() {
  const location = useLocation();

  // Mock data (replace later with API)
  const today = [
    { name: "Fajr", time: "05:40" },
    { name: "Dhuhr", time: "12:30" },
    { name: "Asr", time: "15:45" },
    { name: "Maghrib", time: "17:10" },
    { name: "Isha", time: "18:30" },
    { name: "Jumuah", time: "13:30" },
  ];

  const dateText = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Phone frame */}
      <div className="mx-auto min-h-screen w-full max-w-md bg-gray-50 shadow-sm">
        {/* Top App Bar */}
        <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b">
          <div className="px-4 pt-3 pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Link
                  to="/"
                  className="h-10 w-10 rounded-2xl bg-gray-900 text-white grid place-items-center text-lg"
                  aria-label="Go to home"
                >
                  ←
                </Link>
                <div className="leading-tight">
                  <p className="text-sm font-semibold text-gray-900">
                    Prayer Times
                  </p>
                  <p className="text-xs text-gray-500">{dateText}</p>
                </div>
              </div>

              <Link
                to="/"
                className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-800 hover:bg-gray-50"
              >
                Home
              </Link>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="px-4 pb-24 pt-4">
          {/* Summary card */}

          {/* Times list */}
          <section className="mt-4 rounded-3xl bg-white border border-gray-100 p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-gray-900">
                Today’s Times
              </h2>
              <span className="text-xs text-gray-500">Local time</span>
            </div>

            <div className="mt-4 space-y-3">
              {today.map((p) => (
                <div
                  key={p.name}
                  className="flex items-center justify-between rounded-2xl bg-gray-50 border border-gray-100 p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-2xl bg-white border border-gray-100 grid place-items-center text-lg">
                      🕌
                    </div>
                    <div className="leading-tight">
                      <p className="text-sm font-semibold text-gray-900">
                        {p.name}
                      </p>
                      <p className="text-xs text-gray-500">Adhan</p>
                    </div>
                  </div>

                  <p className="text-lg font-semibold text-gray-900">
                    {p.time}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-4 text-[11px] text-gray-500">
              Later: connect to backend and highlight “next prayer”.
            </p>
          </section>

          {/* Extra actions */}
          <section className="mt-4 rounded-3xl bg-white border border-gray-100 p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-gray-900">More</h2>

            <div className="mt-3 grid grid-cols-2 gap-3">
              <Link
                to="/announcements"
                className="rounded-2xl bg-gray-50 border border-gray-100 p-4 text-center font-semibold text-sm text-gray-900 hover:bg-gray-100 transition"
              >
                📢 Announcements
              </Link>
              <Link
                to="/events"
                className="rounded-2xl bg-gray-50 border border-gray-100 p-4 text-center font-semibold text-sm text-gray-900 hover:bg-gray-100 transition"
              >
                📅 Events
              </Link>
            </div>
          </section>
        </main>

        {/* Bottom Tab Bar */}
        <nav className="fixed bottom-0 left-0 right-0 z-30">
          <div className="mx-auto w-full max-w-md border-t bg-white">
            <div className="grid grid-cols-3 px-2 py-2">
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

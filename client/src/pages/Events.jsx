// client/src/pages/Events.jsx
import { Link, useLocation } from "react-router-dom";

export default function Events() {
  const location = useLocation();

  // Mock data (replace later with API)
  const events = [
    {
      id: 1,
      title: "Community Dinner",
      date: "Sat • 7:30 PM",
      location: "Main Hall",
      desc: "Family friendly dinner. Volunteers needed for setup/cleanup.",
      tag: "Community",
    },
    {
      id: 2,
      title: "Qur'an Circle (Halaqah)",
      date: "Sun • After Asr",
      location: "Classroom 2",
      desc: "Weekly reflection and recitation. Bring your mushaf.",
      tag: "Learning",
    },
    {
      id: 3,
      title: "Youth Sports Night",
      date: "Wed • 8:00 PM",
      location: "Sports Area",
      desc: "A safe space for youth to connect and stay active.",
      tag: "Youth",
    },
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
                  <p className="text-sm font-semibold text-gray-900">Events</p>
                  <p className="text-xs text-gray-500">{dateText}</p>
                </div>
              </div>

              <Link
                to="/contact"
                className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-800 hover:bg-gray-50"
              >
                Contact
              </Link>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="px-4 pb-24 pt-4">
          {/* Header card */}
          <section className="rounded-3xl bg-gray-900 text-white p-5 shadow-sm">
            <p className="text-xs text-white/70">Upcoming</p>
            <h1 className="mt-1 text-xl font-semibold tracking-tight">
              Mosque Events
            </h1>
            <p className="mt-1 text-sm text-white/80">
              Programs, gatherings, classes, and community activities.
            </p>

            <div className="mt-4 flex gap-2">
              <Link
                to="/announcements"
                className="flex-1 rounded-2xl bg-white text-gray-900 px-4 py-3 text-sm font-semibold text-center hover:bg-gray-100"
              >
                Announcements
              </Link>
              <Link
                to="/donations"
                className="rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-semibold hover:bg-white/15"
              >
                Donate
              </Link>
            </div>
          </section>

          {/* Events list */}
          <section className="mt-4 space-y-3">
            {events.map((e) => (
              <div
                key={e.id}
                className="rounded-3xl bg-white border border-gray-100 p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      {e.title}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {e.date} • {e.location}
                    </p>
                  </div>

                  <span className="rounded-2xl bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-800">
                    {e.tag}
                  </span>
                </div>

                <p className="mt-3 text-sm text-gray-700 leading-relaxed">
                  {e.desc}
                </p>

                <div className="mt-4 flex gap-2">
                  <Link
                    to="/contact"
                    className="flex-1 rounded-2xl bg-gray-50 border border-gray-100 px-4 py-3 text-center text-sm font-semibold text-gray-900 hover:bg-gray-100 transition"
                  >
                    Ask / Join
                  </Link>
                  <Link
                    to="/donations"
                    className="flex-1 rounded-2xl bg-gray-900 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-gray-800 transition"
                  >
                    Support
                  </Link>
                </div>
              </div>
            ))}
          </section>

          {/* Empty state (for later) */}
          {events.length === 0 ? (
            <section className="mt-4 rounded-3xl bg-white border border-gray-100 p-6 text-center shadow-sm">
              <p className="text-sm font-semibold text-gray-900">
                No upcoming events
              </p>
              <p className="mt-1 text-sm text-gray-600">
                Check back soon for new programs.
              </p>
            </section>
          ) : null}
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

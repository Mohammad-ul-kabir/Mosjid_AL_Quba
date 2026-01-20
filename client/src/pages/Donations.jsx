// client/src/pages/Donations.jsx
import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Donations() {
  const location = useLocation();

  const presets = [5, 10, 20, 50, 100];
  const [selected, setSelected] = useState(20);
  const [custom, setCustom] = useState("");
  const [isCustom, setIsCustom] = useState(false);

  const dateText = useMemo(() => {
    return new Date().toLocaleDateString(undefined, {
      weekday: "long",
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }, []);

  const amount = useMemo(() => {
    if (!isCustom) return selected;
    const n = Number(custom);
    return Number.isFinite(n) && n > 0 ? n : 0;
  }, [isCustom, selected, custom]);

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
                  <p className="text-sm font-semibold text-gray-900">Donate</p>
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
            <p className="text-xs text-white/70">Support the Masjid</p>
            <h1 className="mt-1 text-xl font-semibold tracking-tight">
              Make a Donation 🤲
            </h1>
            <p className="mt-1 text-sm text-white/80">
              Your support helps maintain the مسجد and community programs.
            </p>
          </section>

          {/* Amount selection */}
          <section className="mt-4 rounded-3xl bg-white border border-gray-100 p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-gray-900">
                Choose an amount
              </h2>
              <span className="text-xs text-gray-500">GBP</span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {presets.map((amt) => {
                const active = !isCustom && selected === amt;
                return (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => {
                      setIsCustom(false);
                      setSelected(amt);
                    }}
                    className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                      active
                        ? "bg-gray-900 text-white border-gray-900"
                        : "bg-gray-50 text-gray-900 border-gray-100 hover:bg-gray-100"
                    }`}
                  >
                    £{amt}
                  </button>
                );
              })}

              {/* Custom */}
              <button
                type="button"
                onClick={() => setIsCustom(true)}
                className={`col-span-3 rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                  isCustom
                    ? "bg-gray-900 text-white border-gray-900"
                    : "bg-white text-gray-900 border-gray-200 hover:bg-gray-50"
                }`}
              >
                Custom Amount
              </button>

              {isCustom ? (
                <div className="col-span-3">
                  <label className="block text-xs font-medium text-gray-600 mb-2">
                    Enter amount (£)
                  </label>
                  <input
                    type="number"
                    inputMode="decimal"
                    min="1"
                    value={custom}
                    onChange={(e) => setCustom(e.target.value)}
                    placeholder="e.g. 25"
                    className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-gray-900/20"
                  />
                  <p className="mt-2 text-[11px] text-gray-500">
                    Tip: enter only numbers. Later you can enforce min/max
                    rules.
                  </p>
                </div>
              ) : null}
            </div>

            {/* Summary */}
            <div className="mt-4 rounded-2xl bg-gray-50 border border-gray-100 p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-gray-900">Selected</p>
                <p className="text-lg font-semibold text-gray-900">
                  £{amount || 0}
                </p>
              </div>
              <p className="mt-1 text-xs text-gray-500">
                Payment will be connected later (Stripe/PayPal).
              </p>
            </div>

            <button
              type="button"
              disabled={amount <= 0}
              className={`mt-4 w-full rounded-2xl px-4 py-3 text-center text-sm font-semibold transition ${
                amount > 0
                  ? "bg-gray-900 text-white hover:bg-gray-800"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
              onClick={() => {
                // Placeholder: later connect to payment
                alert(`Continue with £${amount} (payment integration later)`);
              }}
            >
              Continue
            </button>
          </section>

          {/* Info */}
          <section className="mt-4 rounded-3xl bg-white border border-gray-100 p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-gray-900">
              Where your donation goes
            </h2>

            <div className="mt-4 space-y-3">
              {[
                {
                  title: "Masjid Maintenance",
                  desc: "Utilities, cleaning, repairs, rent, and supplies.",
                },
                {
                  title: "Programs & Education",
                  desc: "Classes, halaqah, youth activities, and events.",
                },
                {
                  title: "Local Support",
                  desc: "Helping families and community needs when possible.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-gray-50 border border-gray-100 p-4"
                >
                  <p className="text-sm font-semibold text-gray-900">
                    {item.title}
                  </p>
                  <p className="mt-1 text-sm text-gray-700">{item.desc}</p>
                </div>
              ))}
            </div>

            <Link
              to="/contact"
              className="mt-4 block rounded-2xl bg-gray-50 border border-gray-100 px-4 py-3 text-center text-sm font-semibold text-gray-900 hover:bg-gray-100 transition"
            >
              Need help? Contact us
            </Link>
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

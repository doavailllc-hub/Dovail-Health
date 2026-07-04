import React, { useState } from "react";

export default function Navbar({ onNavigate, activePage, user, onLogout }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuItems = [
    { id: "doctors", label: "Doctors" },
    { id: "hospitals", label: "Hospitals" },
    { id: "labs", label: "Labs" },
    { id: "membership", label: "Membership" },
    { id: "loans", label: "Quick Loan" },
  ];

  const goTo = (page) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-4">
          <button
            onClick={() => goTo("doctors")}
            className="flex items-center gap-2 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-white font-bold">
              D
            </div>
            <div className="leading-tight">
              <div className="text-lg font-semibold tracking-tight text-slate-900">
                Dovail Health
              </div>
              <div className="hidden sm:block text-xs text-slate-500">
                Care made simple
              </div>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-1">
            {menuItems.map((item) => {
              const active = activePage === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => goTo(item.id)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    active
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <>
                <button
                  onClick={() => goTo("profile")}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                    activePage === "profile"
                      ? "border-blue-600 bg-blue-600 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {user.name || "Profile"}
                </button>

                <button
                  onClick={onLogout}
                  className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => goTo("auth")}
                className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
              >
                Sign in
              </button>
            )}
          </div>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700"
          >
            Menu
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-100 py-3">
            <div className="grid gap-1">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => goTo(item.id)}
                  className={`rounded-xl px-4 py-3 text-left text-sm font-medium ${
                    activePage === item.id
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <div className="my-2 border-t border-slate-100" />

              {user ? (
                <>
                  <button
                    onClick={() => goTo("profile")}
                    className="rounded-xl px-4 py-3 text-left text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Profile
                  </button>
                  <button
                    onClick={onLogout}
                    className="rounded-xl px-4 py-3 text-left text-sm font-medium text-red-600 hover:bg-red-50"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <button
                  onClick={() => goTo("auth")}
                  className="rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white"
                >
                  Sign in
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
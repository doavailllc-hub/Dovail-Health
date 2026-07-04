import React from "react";

export default function Footer({ onNavigate }) {
  const year = new Date().getFullYear();

  const links = [
    { label: "Doctors", page: "doctors" },
    { label: "Hospitals", page: "hospitals" },
    { label: "Labs", page: "labs" },
    { label: "Membership", page: "membership" },
    { label: "Quick Loan", page: "loans" },
  ];

  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <button
              onClick={() => onNavigate("doctors")}
              className="flex items-center gap-2 text-left"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
                D
              </div>
              <div>
                <div className="text-lg font-semibold text-slate-950">
                  Dovail Health
                </div>
                <div className="text-xs text-slate-500">
                  Care made simple
                </div>
              </div>
            </button>

            <p className="mt-4 max-w-md text-sm leading-7 text-slate-600">
              Book doctor tokens, find hospitals and labs, manage appointments,
              and access healthcare services through one simple platform.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-950">Services</h4>
            <div className="mt-4 grid gap-3">
              {links.map((item) => (
                <button
                  key={item.page}
                  onClick={() => onNavigate(item.page)}
                  className="w-fit text-sm text-slate-600 hover:text-blue-700"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-950">Support</h4>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <p>Calicut, Kerala, India</p>
              <p>support@dovailhealth.com</p>
              <p className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 w-fit">
                Platform online
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-slate-100 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Dovail Health. All rights reserved.</p>

          <div className="flex flex-wrap gap-5">
            <button className="hover:text-slate-900">Terms</button>
            <button className="hover:text-slate-900">Privacy</button>
            <button className="hover:text-slate-900">Refunds</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
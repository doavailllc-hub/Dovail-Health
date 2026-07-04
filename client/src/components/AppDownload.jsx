import React from "react";

export default function AppDownload() {
  return (
    <section className="mt-16 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="grid items-center gap-10 px-8 py-10 lg:grid-cols-2 lg:px-14 lg:py-14">
        <div>
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-blue-700">
            Dovail Mobile
          </span>

          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
            Healthcare in your pocket.
          </h2>

          <p className="mt-4 max-w-xl text-base leading-8 text-slate-600">
            Book appointments, receive token updates, access prescriptions,
            laboratory reports, and manage your family's healthcare—all from
            one secure mobile application.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-6 py-3 transition hover:border-slate-300 hover:shadow-sm">
              <svg
                className="h-7 w-7"
                viewBox="0 0 512 512"
                fill="currentColor"
              >
                <path d="M325.3 234.3L104.9 13.9C97.6 6.6 86.1 4.8 76.8 9.3c-9.3 4.5-15.1 14-15.1 24.3v444.8c0 10.3 5.8 19.8 15.1 24.3 9.3 4.5 20.8 2.7 28.1-4.6l220.4-220.4c11.3-11.3 11.3-29.7 0-41z" />
                <path d="M367.3 192.3l58.8-33.9c31.3-18.1 31.3-63.3 0-81.4L360.7 39 294.8 104.9z" />
                <path d="M294.8 407.1l65.9 65.9 65.4-37.9c31.3-18.1 31.3-63.3 0-81.4l-58.8-33.9z" />
              </svg>

              <div className="text-left">
                <div className="text-xs text-slate-500">
                  Coming soon on
                </div>
                <div className="font-semibold text-slate-900">
                  Google Play
                </div>
              </div>
            </button>

            <button className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-6 py-3 opacity-70">
              <svg
                className="h-7 w-7"
                viewBox="0 0 384 512"
                fill="currentColor"
              >
                <path d="M318.7 268.1c-.3-48.5 39.6-71.7 41.4-72.8-22.7-33.2-58-37.8-70.4-38.3-29.8-3.1-58.3 17.5-73.5 17.5-15.5 0-38.9-17-64-16.5-32.8.5-63.4 19.1-80.2 48.5-34.4 59.6-8.7 147.3 24.2 194.9 16.5 23.3 35.8 49.3 61.1 48.3 24.8-1 34.1-15.8 64-15.8 29.6 0 38.3 15.8 64.2 15.2 26.6-.4 43.3-23.8 59.2-47.3 19-27 26.7-53.5 27-54.8-.6-.2-51-19.5-51-77z" />
              </svg>

              <div className="text-left">
                <div className="text-xs text-slate-500">
                  Available soon on
                </div>
                <div className="font-semibold text-slate-900">
                  App Store
                </div>
              </div>
            </button>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="relative h-[520px] w-[260px] rounded-[40px] border-8 border-slate-900 bg-slate-900 shadow-2xl">
            <div className="absolute left-1/2 top-3 h-2 w-24 -translate-x-1/2 rounded-full bg-slate-700" />

            <div className="h-full rounded-[32px] bg-gradient-to-b from-blue-50 to-white p-6">
              <div className="rounded-2xl bg-white p-5 shadow-sm">
                <div className="text-sm font-semibold text-slate-900">
                  Good morning 👋
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  Your health dashboard
                </div>

                <div className="mt-5 space-y-3">
                  <div className="rounded-xl bg-blue-50 p-3">
                    <div className="text-xs text-slate-500">
                      Next appointment
                    </div>
                    <div className="mt-1 font-semibold text-slate-900">
                      Dr. Sarah Wilson
                    </div>
                    <div className="text-sm text-blue-700">
                      Today • 10:30 AM
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 p-3">
                    <div className="text-xs text-slate-500">
                      Token status
                    </div>
                    <div className="mt-1 text-lg font-bold text-emerald-600">
                      #12
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 p-3">
                    <div className="text-xs text-slate-500">
                      Lab reports
                    </div>
                    <div className="mt-1 font-medium text-slate-900">
                      2 reports available
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
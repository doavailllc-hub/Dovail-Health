import React, { useMemo, useState } from "react";

export default function LabPage({ onBack }) {
  const [search, setSearch] = useState("");

  const labs = [
    {
      id: 1,
      name: "Dovail Central Labs & Imaging",
      type: "NABL Accredited",
      location: "Focus Mall Road, Calicut",
      popularTests: ["MRI Scan", "HRCT Chest", "Advanced Lipids"],
      turnaround: "6-12 Hours",
      homeCollection: true,
      rating: "4.9",
    },
    {
      id: 2,
      name: "Metromed Diagnostic Center",
      type: "Radiology Specialist",
      location: "Mini Bypass Road, Calicut",
      popularTests: ["4D Ultrasound", "Digital X-Ray", "CT Scan"],
      turnaround: "12-24 Hours",
      homeCollection: false,
      rating: "4.6",
    },
    {
      id: 3,
      name: "Malabar Pathology Hub",
      type: "Biochemistry Lab",
      location: "Old Bus Stand, Thalassery",
      popularTests: ["Full Body Checkup", "HbA1c", "Thyroid Profile"],
      turnaround: "4-8 Hours",
      homeCollection: true,
      rating: "4.7",
    },
  ];

  const filteredLabs = useMemo(() => {
    const value = search.trim().toLowerCase();
    if (!value) return labs;

    return labs.filter((lab) =>
      [lab.name, lab.type, lab.location, ...lab.popularTests]
        .join(" ")
        .toLowerCase()
        .includes(value)
    );
  }, [search]);

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <button
            onClick={onBack}
            className="mb-8 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            ← Back
          </button>

          <div className="max-w-3xl">
            <div className="mb-4 inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
              Labs & Diagnostics
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-slate-950">
              Book lab tests and scans with trusted partners.
            </h1>

            <p className="mt-4 text-base leading-8 text-slate-600">
              Compare diagnostic centers, check report turnaround time, and
              schedule lab tests or scans with simple booking support.
            </p>

            <div className="mt-8 max-w-2xl rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search test, scan, lab, or location..."
                className="min-h-12 w-full rounded-xl border-0 px-4 text-sm outline-none placeholder:text-slate-400"
              />
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
            Diagnostic partners
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {filteredLabs.length} partner{filteredLabs.length === 1 ? "" : "s"} found
          </p>
        </div>

        {filteredLabs.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">
              No labs found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Try searching another test, scan, or location.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredLabs.map((lab) => (
              <article
                key={lab.id}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-lg font-semibold text-blue-700">
                    L
                  </div>

                  <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
                    ★ {lab.rating}
                  </span>
                </div>

                <div className="mt-5">
                  <h3 className="text-lg font-semibold text-slate-950">
                    {lab.name}
                  </h3>

                  <div className="mt-2 flex flex-wrap gap-2">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                      {lab.type}
                    </span>

                    {lab.homeCollection && (
                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                        Home collection
                      </span>
                    )}
                  </div>

                  <p className="mt-4 text-sm text-slate-500">
                    {lab.location}
                  </p>
                </div>

                <div className="mt-5">
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Popular tests
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {lab.popularTests.map((test) => (
                      <span
                        key={test}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600"
                      >
                        {test}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 rounded-2xl bg-slate-50 p-4">
                  <p className="text-xs text-slate-500">Report turnaround</p>
                  <p className="mt-1 text-base font-semibold text-slate-950">
                    {lab.turnaround}
                  </p>
                </div>

                <button className="mt-6 w-full rounded-2xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
                  Schedule lab test
                </button>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
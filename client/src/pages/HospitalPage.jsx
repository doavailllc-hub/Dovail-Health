import React, { useMemo, useState } from "react";

export default function HospitalPage({ onBack }) {
  const [search, setSearch] = useState("");

  const hospitals = [
    {
      id: 1,
      name: "MIMS Hospital Complex",
      type: "Super Speciality Hospital",
      location: "Govindapuram, Calicut",
      departments: 24,
      emergencyBeds: 12,
      rating: "4.8",
    },
    {
      id: 2,
      name: "Baby Memorial Hospital",
      type: "Multi Speciality Hospital",
      location: "Indira Gandhi Road, Calicut",
      departments: 32,
      emergencyBeds: 18,
      rating: "4.7",
    },
    {
      id: 3,
      name: "Co-operative Hospital",
      type: "General Hospital",
      location: "Thalassery, Kerala",
      departments: 14,
      emergencyBeds: 4,
      rating: "4.2",
    },
  ];

  const filteredHospitals = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) return hospitals;

    return hospitals.filter((hospital) =>
      [hospital.name, hospital.type, hospital.location]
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
              Network Hospitals
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-slate-950">
              Find trusted hospitals near you.
            </h1>

            <p className="mt-4 text-base leading-8 text-slate-600">
              Browse verified hospitals, specialties, emergency availability,
              and connected OPD services.
            </p>

            <div className="mt-8 max-w-2xl rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search hospital, location, or specialty..."
                className="min-h-12 w-full rounded-xl border-0 px-4 text-sm outline-none placeholder:text-slate-400"
              />
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
              Available hospitals
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {filteredHospitals.length} hospital
              {filteredHospitals.length === 1 ? "" : "s"} found
            </p>
          </div>
        </div>

        {filteredHospitals.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">
              No hospitals found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Try searching another location or hospital name.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredHospitals.map((hospital) => (
              <article
                key={hospital.id}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-lg font-semibold text-blue-700">
                    H
                  </div>

                  <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
                    ★ {hospital.rating}
                  </span>
                </div>

                <div className="mt-5">
                  <h3 className="text-lg font-semibold text-slate-950">
                    {hospital.name}
                  </h3>

                  <p className="mt-1 text-sm text-blue-700">
                    {hospital.type}
                  </p>

                  <p className="mt-4 text-sm text-slate-500">
                    {hospital.location}
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-xs text-slate-500">Specialties</p>
                    <p className="mt-1 text-base font-semibold text-slate-950">
                      {hospital.departments}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-emerald-50 p-4">
                    <p className="text-xs text-emerald-700">
                      Emergency beds
                    </p>
                    <p className="mt-1 text-base font-semibold text-emerald-700">
                      {hospital.emergencyBeds}
                    </p>
                  </div>
                </div>

                <button className="mt-6 w-full rounded-2xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
                  View OPD doctors
                </button>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
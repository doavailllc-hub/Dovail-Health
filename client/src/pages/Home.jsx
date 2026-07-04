import React, { useEffect, useMemo, useState } from "react";
import DoctorCard from "../components/DoctorCard.jsx";
import AppDownload from "../components/AppDownload.jsx";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://health.dovail.com/api";

export default function Home({ onBookDoctor }) {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const loadDoctors = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await fetch(`${API_BASE_URL}/doctors`, {
          signal: controller.signal,
        });

        if (!res.ok) throw new Error("Failed to load doctors");

        const data = await res.json();
        setDoctors(Array.isArray(data) ? data : []);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Doctor load failed:", err);
          setError("We could not load doctors right now. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    };

    loadDoctors();

    return () => controller.abort();
  }, []);

  const filteredDoctors = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) return doctors;

    return doctors.filter((doctor) => {
      const text = [
        doctor.name,
        doctor.specialty,
        doctor.speciality,
        doctor.department,
        doctor.hospital,
        doctor.clinic,
        doctor.location,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return text.includes(value);
    });
  }, [doctors, search]);

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <section className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 sm:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
              Digital healthcare made simple
            </div>

            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-slate-950">
              Book doctor tokens without waiting in queues.
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-8 text-slate-600">
              Find trusted doctors, check availability, and book your digital
              token in a few seconds.
            </p>

            <div className="mt-8 mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search doctors, specialty, hospital, location..."
                  className="min-h-12 flex-1 rounded-xl border-0 px-4 text-sm outline-none placeholder:text-slate-400"
                />

                <button className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700">
                  Search
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm text-slate-600">
              <span className="rounded-full bg-slate-100 px-4 py-2">
                Online token booking
              </span>
              <span className="rounded-full bg-slate-100 px-4 py-2">
                Trusted doctors
              </span>
              <span className="rounded-full bg-slate-100 px-4 py-2">
                Easy appointments
              </span>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
              Available doctors
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {loading
                ? "Loading doctors..."
                : `${filteredDoctors.length} doctor${
                    filteredDoctors.length === 1 ? "" : "s"
                  } found`}
            </p>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="h-56 animate-pulse rounded-3xl border border-slate-200 bg-white"
              />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-3xl border border-red-100 bg-red-50 p-8 text-center">
            <p className="font-medium text-red-700">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 rounded-full bg-red-600 px-5 py-2 text-sm font-semibold text-white"
            >
              Retry
            </button>
          </div>
        ) : filteredDoctors.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">
              No doctors found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Try a different specialty, hospital, or location.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDoctors.map((doctor) => (
              <DoctorCard
                key={doctor.id}
                doctor={doctor}
                onBookDoctor={onBookDoctor}
              />
            ))}
          </div>
        )}

        <div className="mt-14">
          <AppDownload />
        </div>
      </main>
    </div>
  );
}
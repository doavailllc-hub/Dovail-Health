import React, { useMemo, useState } from "react";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://health.dovail.com/api";

const today = new Date().toISOString().split("T")[0];

const timeSlots = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
];

export default function AppointmentPage({ doctor, user, onBack }) {
  const [form, setForm] = useState({
    patient_name: user?.name || "",
    age: user?.age || "",
    phone_number: user?.phone || "",
    place: user?.address || "",
    booking_date: today,
    booking_time: "10:00 AM",
    appointment_type: "Clinic visit",
    symptoms: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [booking, setBooking] = useState(null);

  const doctorName = doctor?.name || "Selected Doctor";
  const doctorSpecialty =
    doctor?.specialization ||
    doctor?.speciality ||
    doctor?.specialty ||
    doctor?.department ||
    "Medical Practitioner";

  const fee = doctor?.fees ? `₹${doctor.fees}` : "Pay at clinic";

  const canSubmit = useMemo(() => {
    return (
      form.patient_name.trim() &&
      form.phone_number.trim() &&
      form.booking_date &&
      form.booking_time &&
      doctor?.id
    );
  }, [form, doctor]);

  const updateForm = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (error) setError("");
  };

  const handleConfirmBooking = async () => {
    if (!canSubmit) {
      setError("Please complete all required booking details.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const payload = {
        patient_name: form.patient_name.trim(),
        age: form.age || null,
        phone_number: form.phone_number.trim(),
        place: form.place.trim(),
        booking_date: form.booking_date,
        booking_time: form.booking_time,
        doctor_id: doctor.id,
        symptoms: form.symptoms.trim(),
        appointment_type: form.appointment_type,
      };

      const res = await fetch(`${API_BASE_URL}/appointments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "Booking failed. Please try again.");
      }

      setBooking(data);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(err.message || "Booking failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!doctor) {
    return (
      <div className="min-h-screen bg-[#f8fafc] px-4 py-12">
        <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h2 className="text-xl font-semibold text-slate-950">
            No doctor selected
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Please choose a doctor before booking an appointment.
          </p>
          <button
            onClick={onBack}
            className="mt-6 rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Back to doctors
          </button>
        </div>
      </div>
    );
  }

  if (booking) {
    return (
      <div className="min-h-screen bg-[#f8fafc] px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-3xl font-semibold text-emerald-700">
            ✓
          </div>

          <h1 className="mt-6 text-3xl font-semibold tracking-tight text-slate-950">
            Appointment booked
          </h1>

          <p className="mt-3 text-slate-600">
            Your token has been generated successfully.
          </p>

          <div className="mx-auto mt-8 max-w-sm rounded-3xl border border-emerald-100 bg-emerald-50 p-6">
            <p className="text-sm font-medium text-emerald-700">
              Your token number
            </p>
            <p className="mt-2 text-5xl font-semibold text-emerald-700">
              #{booking.token_number}
            </p>
          </div>

          <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-5 text-left">
            <div className="grid gap-4 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Doctor</span>
                <span className="font-medium text-slate-950">{doctorName}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Date</span>
                <span className="font-medium text-slate-950">
                  {form.booking_date}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Time</span>
                <span className="font-medium text-slate-950">
                  {form.booking_time}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Patient</span>
                <span className="font-medium text-slate-950">
                  {form.patient_name}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={onBack}
            className="mt-8 rounded-2xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Back to doctors
          </button>
        </div>
      </div>
    );
  }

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
              Appointment booking
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-slate-950">
              Confirm your appointment.
            </h1>

            <p className="mt-4 text-base leading-8 text-slate-600">
              Review doctor details, choose your preferred time, and generate
              your digital token.
            </p>
          </div>
        </div>
      </section>

      <main className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-950">
              Doctor details
            </h2>

            <div className="mt-5 flex items-start gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-lg font-semibold text-blue-700">
                {doctorName
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </div>

              <div className="min-w-0">
                <h3 className="text-xl font-semibold text-slate-950">
                  Dr. {doctorName}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  {doctorSpecialty}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                    {doctor?.experience || "5+ yrs experience"}
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                    {doctor?.hospital || "Clinic visit available"}
                  </span>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                    Active today
                  </span>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-950">
              Patient information
            </h2>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field label="Patient name" required>
                <input
                  value={form.patient_name}
                  onChange={(e) => updateForm("patient_name", e.target.value)}
                  className="input"
                  placeholder="Enter patient name"
                />
              </Field>

              <Field label="Phone number" required>
                <input
                  value={form.phone_number}
                  onChange={(e) => updateForm("phone_number", e.target.value)}
                  className="input"
                  placeholder="Enter phone number"
                />
              </Field>

              <Field label="Age">
                <input
                  value={form.age}
                  onChange={(e) => updateForm("age", e.target.value)}
                  className="input"
                  placeholder="Age"
                  type="number"
                  min="0"
                />
              </Field>

              <Field label="Place">
                <input
                  value={form.place}
                  onChange={(e) => updateForm("place", e.target.value)}
                  className="input"
                  placeholder="City or place"
                />
              </Field>
            </div>
          </section>

          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-950">
              Appointment schedule
            </h2>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field label="Date" required>
                <input
                  value={form.booking_date}
                  min={today}
                  onChange={(e) => updateForm("booking_date", e.target.value)}
                  className="input"
                  type="date"
                />
              </Field>

              <Field label="Appointment type">
                <select
                  value={form.appointment_type}
                  onChange={(e) =>
                    updateForm("appointment_type", e.target.value)
                  }
                  className="input"
                >
                  <option>Clinic visit</option>
                  <option>Video consultation</option>
                  <option>Follow-up visit</option>
                </select>
              </Field>
            </div>

            <div className="mt-5">
              <p className="mb-3 text-sm font-medium text-slate-700">
                Preferred time
              </p>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => updateForm("booking_time", slot)}
                    className={`rounded-2xl border px-3 py-3 text-sm font-medium transition ${
                      form.booking_time === slot
                        ? "border-blue-600 bg-blue-50 text-blue-700"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <Field label="Symptoms or notes">
                <textarea
                  value={form.symptoms}
                  onChange={(e) => updateForm("symptoms", e.target.value)}
                  className="input min-h-28 resize-none"
                  placeholder="Optional: describe symptoms or reason for visit"
                />
              </Field>
            </div>
          </section>
        </div>

        <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">
          <h2 className="text-lg font-semibold text-slate-950">
            Booking summary
          </h2>

          <div className="mt-5 space-y-4 text-sm">
            <SummaryRow label="Doctor" value={`Dr. ${doctorName}`} />
            <SummaryRow label="Specialty" value={doctorSpecialty} />
            <SummaryRow label="Date" value={form.booking_date} />
            <SummaryRow label="Time" value={form.booking_time} />
            <SummaryRow label="Type" value={form.appointment_type} />
            <SummaryRow label="Fee" value={fee} />
          </div>

          {error && (
            <div className="mt-5 rounded-2xl border border-red-100 bg-red-50 p-4 text-sm font-medium text-red-700">
              {error}
            </div>
          )}

          <button
            onClick={handleConfirmBooking}
            disabled={loading || !canSubmit}
            className="mt-6 w-full rounded-2xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            {loading ? "Booking..." : "Confirm appointment"}
          </button>

          <p className="mt-4 text-center text-xs leading-5 text-slate-500">
            Your token number will be generated after confirmation.
          </p>
        </aside>
      </main>

      <style>{`
        .input {
          width: 100%;
          min-height: 48px;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          background: white;
          padding: 0 16px;
          font-size: 14px;
          color: #0f172a;
          outline: none;
        }
        .input:focus {
          border-color: #2563eb;
          box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.08);
        }
      `}</style>
    </div>
  );
}

function Field({ label, required, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-700">
        {label} {required && <span className="text-red-500">*</span>}
      </span>
      {children}
    </label>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex justify-between gap-4 border-b border-slate-100 pb-3">
      <span className="text-slate-500">{label}</span>
      <span className="text-right font-medium text-slate-950">{value}</span>
    </div>
  );
}
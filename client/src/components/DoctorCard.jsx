import React, { useState } from "react";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://health.dovail.com/api";

const getDoctorImage = (doctor) => {
  const image =
    doctor.profilePicture ||
    doctor.profile_picture ||
    doctor.doctor_img ||
    doctor.image ||
    doctor.img ||
    doctor.photo;

  if (!image) return null;
  if (image.startsWith("http")) return image;

  return `${API_BASE_URL.replace("/api", "")}${image}`;
};

const getInitials = (name = "Doctor") =>
  name
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export default function DoctorCard({ doctor, onBookDoctor }) {
  const [imageFailed, setImageFailed] = useState(false);

  const imageUrl = getDoctorImage(doctor);
  const showImage = imageUrl && !imageFailed;

  const specialty =
    doctor.specialty ||
    doctor.specialization ||
    doctor.speciality ||
    doctor.department ||
    "Medical Practitioner";

  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start gap-4">
        {showImage ? (
          <img
            src={imageUrl}
            alt={doctor.name || "Doctor"}
            className="h-16 w-16 rounded-2xl border border-slate-200 object-cover"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-lg font-semibold text-blue-700">
            {getInitials(doctor.name)}
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="truncate text-base font-semibold text-slate-950">
                {doctor.name || "Doctor"}
              </h3>
              <p className="mt-1 text-sm text-slate-500">{specialty}</p>
            </div>

            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
              Active
            </span>
          </div>

          <div className="mt-4 grid gap-2 text-sm text-slate-600">
            <InfoRow label="Experience" value={doctor.experience || "5+ yrs"} />
            <InfoRow
              label="Consultation"
              value={doctor.fees ? `₹${doctor.fees}` : "Available"}
            />
            <InfoRow
              label="Location"
              value={doctor.location || doctor.hospital || "Nearby clinic"}
            />
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onBookDoctor?.(doctor)}
        className="mt-5 w-full rounded-2xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
      >
        Book appointment
      </button>
    </article>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span>{label}</span>
      <span className="max-w-[140px] truncate text-right font-medium text-slate-900">
        {value}
      </span>
    </div>
  );
}
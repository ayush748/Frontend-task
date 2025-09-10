"use client";
import React from "react";
import Badge from "./Badges";

type Contact = { address?: string | null; number?: string | null; email?: string | null };
type Patient = {
  patient_id: number;
  patient_name: string;
  age?: number;
  photo_url?: string | null;
  contact: Contact[];
  medical_issue?: string | null;
};

export default function PatientRow({ p }: { p: Patient }) {
  const avatar = p.photo_url || "/default-avatar.png";

  return (
    <div className="grid grid-cols-[100px_200px_80px_160px_250px_160px_220px] gap-4 px-6 py-4 items-center border-b last:border-0">
      {/* ID */}
      <div className="text-sm text-gray-600">
        ID-{String(p.patient_id).padStart(4, "0")}
      </div>

      {/* Name + Avatar */}
      <div className="flex items-center gap-3">
        <img
          src={avatar}
          onError={(e) => (e.currentTarget.src = "/default-avatar.png")}
          className="w-9 h-9 rounded-full object-cover"
          alt={p.patient_name}
        />
        <span className="text-sm font-medium">{p.patient_name}</span>
      </div>

      {/* Age */}
      <div className="text-sm">{p.age ?? "—"}</div>

      {/* Medical Issue Badge */}
      <div>
        <Badge issue={p.medical_issue} />
      </div>

      {/* Address */}
      <div className="text-sm text-gray-700 truncate">
        {p.contact?.[0]?.address ?? "N/A"}
      </div>

      {/* Phone */}
      <div className="text-sm text-blue-600">
        {p.contact?.[0]?.number ?? "N/A"}
      </div>

      {/* Email */}
      <div className="text-sm text-gray-600 truncate">
        {p.contact?.[0]?.email ?? "N/A"}
      </div>
    </div>
  );
}

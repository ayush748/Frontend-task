"use client";
import React from "react";
import { Patient } from "../types";
import Badge from "./Badges";

export default function PatientCard({ p }: { p: Patient }) {
  const avatar = p.photo_url || "/default-avatar.png";

  return (
    <div className="bg-white rounded-xl shadow p-4 flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <img
          src={avatar}
          onError={(e) => (e.currentTarget.src = "/default-avatar.png")}
          className="w-16 h-16 rounded-full object-cover"
          alt={p.patient_name}
        />
        <div>
          <h3 className="text-lg font-semibold">{p.patient_name}</h3>
          <p className="text-sm text-gray-500">ID-{String(p.patient_id).padStart(4, "0")}</p>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-gray-600">Age: {p.age ?? "—"}</span>
        <Badge issue={p.medical_issue} />
      </div>

      <div className="text-sm text-gray-700">
        <p>📍 {p.contact?.address ?? "N/A"}</p>
        <p>📞 {p.contact?.number ?? "N/A"}</p>
        <p>✉️ {p.contact?.email ?? "N/A"}</p>
      </div>
    </div>
  );
}

"use client";
import React from "react";
import { Patient } from "../types";
import PatientRow from "./PatientRow";

export default function PatientTable({ items }: { items: Patient[] }) {
  return (
    <div className="bg-white rounded-lg border overflow-hidden">
      <div className="grid grid-cols-[100px_200px_80px_160px_250px_160px_220px] gap-4 px-6 py-3 text-xs font-semibold text-gray-600 border-b bg-gray-50">
        <div>ID</div>
        <div>Name</div>
        <div>Age</div>
        <div>Medical Issue</div>
        <div>Address</div>
        <div>Phone</div>
        <div>Email</div>
      </div>

      <div>
        {items.map((p) => (
          <PatientRow key={p.patient_id} p={p} />
        ))}
      </div>
    </div>
  );
}

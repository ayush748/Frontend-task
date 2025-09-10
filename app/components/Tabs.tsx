// app/components/Tabs.tsx
"use client";
import React from "react";

export default function Tabs({ view, onChange }: { view: "table" | "card"; onChange: (v: "table"|"card") => void }) {
  return (
    <div className="flex items-center gap-6 border-b pb-3">
      <button className={`pb-2 ${view === "table" ? "text-primary border-b-2 border-primary" : "text-muted"}`} onClick={() => onChange("table")}>Table View</button>
      <button className={`pb-2 ${view === "card" ? "text-primary border-b-2 border-primary" : "text-muted"}`} onClick={() => onChange("card")}>Card View</button>
    </div>
  );
}

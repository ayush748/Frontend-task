// app/components/Badge.tsx
"use client";
import React from "react";

type Props = { issue?: string | null };

const mapping: Record<string, { bg: string; border: string; text: string }> = {
  fever: { bg: "bg-[rgba(255,107,107,0.12)]", border: "border-[rgba(255,107,107,0.3)]", text: "text-[#D94343]" },
  headache: { bg: "bg-[rgba(255,183,77,0.12)]", border: "border-[rgba(255,183,77,0.28)]", text: "text-[#B86C16]" },
  "sore throat": { bg: "bg-[rgba(247,220,111,0.12)]", border: "border-[rgba(247,220,111,0.28)]", text: "text-[#9A7D0B]" },
  rash: { bg: "bg-[rgba(255,138,182,0.12)]", border: "border-[rgba(255,138,182,0.28)]", text: "text-[#A32763]" },
  "sprained ankle": { bg: "bg-[rgba(110,231,183,0.12)]", border: "border-[rgba(110,231,183,0.28)]", text: "text-[#13824B]" },
  "ear infection": { bg: "bg-[rgba(112,197,255,0.12)]", border: "border-[rgba(112,197,255,0.28)]", text: "text-[#0E6FA8]" },
  sinusitis: { bg: "bg-[rgba(189,189,189,0.12)]", border: "border-[rgba(189,189,189,0.28)]", text: "text-[#5B5B5B]" },
};

export default function Badge({ issue }: Props) {
  if (!issue) {
    return <span className="inline-block px-3 py-1 text-xs text-gray-600 border rounded">N/A</span>;
  }
  const key = issue.toLowerCase();
  const style = mapping[key] ?? { bg: "bg-gray-100", border: "border-gray-200", text: "text-gray-700" };
  return (
    <span className={`inline-flex items-center text-xs font-medium ${style.bg} ${style.text} px-3 py-1 border ${style.border} rounded-md`}>
      {issue}
    </span>
  );
}

// app/components/SearchBar.tsx
"use client";
import React from "react";

export default function SearchBar({ value, onChange }: { value: string; onChange: (v: string) => void; }) {
  return (
    <div className="flex gap-3 items-center w-full">
      <div className="flex-1 search-shell flex items-center gap-3 px-3">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16z" stroke="#9AA8C0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M21 21l-4.35-4.35" stroke="#9AA8C0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        <input value={value} onChange={(e)=> onChange(e.target.value)} placeholder="Search by name..." className="bg-transparent outline-none w-full text-sm" />
      </div>
      <button className="px-3 py-2 border rounded-md text-sm">Filter</button>
    </div>
  );
}

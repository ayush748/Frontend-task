"use client";
import React from "react";

type HeaderProps = {
  total: number;
  onDownload: () => void;
  onAdd: () => void;
};

export default function Header({ total, onDownload, onAdd }: HeaderProps) {
  return (
    <header className="mb-6">
      <div className="bg-[#2E76F4] rounded-b-xl px-8 py-6 text-white">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between">
          {/* Left side: Title + count */}
          <div>
            <h1 className="text-2xl font-bold leading-tight">Patient Directory</h1>
            <p className="text-sm opacity-90 mt-1">{total ?? 0} Patients Found</p>
          </div>

          {/* Right side: Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={onAdd}
              className="bg-white text-[#2E76F4] px-4 py-2 rounded-md font-medium shadow hover:bg-gray-100"
            >
              + Add
            </button>
            <button
              onClick={onDownload}
              className="bg-white/10 border border-white/30 px-4 py-2 rounded-md hover:bg-white/20"
            >
              Download PDF Report
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

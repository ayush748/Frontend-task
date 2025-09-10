"use client";
import React from "react";

type FiltersProps = {
  issues: string[];
  selected: string;
  onSelect: React.Dispatch<React.SetStateAction<string>>;
  sort: string;
  onSort: React.Dispatch<React.SetStateAction<string>>;
};

export default function Filters({ issues, selected, onSelect, sort, onSort }: FiltersProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 bg-white border-b">
      {/* Search */}
      <div className="flex-1 max-w-md">
        <input
          type="text"
          placeholder="Search by name..."
          className="w-full rounded-md border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
        />
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        {/* Filter Dropdown */}
        <select
          value={selected}
          onChange={(e) => onSelect(e.target.value)}
          className="rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
          aria-label="Filter issues"
        >
          <option value="">All issues</option>
          {issues.map((issue) => (
            <option key={issue} value={issue}>
              {issue}
            </option>
          ))}
        </select>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Sort by:</span>
          <select
            value={sort}
            onChange={(e) => onSort(e.target.value)}
            className="rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
            title="Sort options"
            aria-label="Sort options"
          >
            <option value="">None</option>
            <option value="name">Name</option>
            <option value="age">Age</option>
          </select>
        </div>
      </div>
    </div>
  );
}

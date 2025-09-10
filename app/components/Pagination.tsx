// app/components/Pagination.tsx
"use client";
import React from "react";

export default function Pagination({ page, total, limit, onPage }: { page:number; total:number; limit:number; onPage:(p:number)=>void; }) {
  const pages = Math.max(1, Math.ceil(total / limit));
  return (
    <div className="flex items-center justify-between mt-6">
      <div className="text-sm text-muted">Showing {total} results</div>
      <div className="flex gap-2">
        <button disabled={page<=1} onClick={()=>onPage(page-1)} className="px-3 py-1 border rounded disabled:opacity-50">Prev</button>
        <div className="px-3 py-1 border rounded">{page} / {pages}</div>
        <button disabled={page>=pages} onClick={()=>onPage(page+1)} className="px-3 py-1 border rounded disabled:opacity-50">Next</button>
      </div>
    </div>
  );
}

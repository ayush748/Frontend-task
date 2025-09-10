"use client";

import { useEffect, useState } from "react";
import { Patient } from "./types";
import Header from "./components/Header";
import Tabs from "./components/Tabs";
import Filters from "./components/Filters";
import PatientTable from "./components/PatientTable";
import PatientCard from "./components/PatientCard";
import Pagination from "./components/Pagination";

export default function Page() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [view, setView] = useState<"table" | "card">("table");

  const [selectedIssue, setSelectedIssue] = useState("");
  const [sort, setSort] = useState("");
  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const limit = 10;
  const issues = ["Fever", "Headache", "Sore throat", "Sprained ankle", "Rash", "Ear infection", "Sinusitis"];

  useEffect(() => {
    const fetchPatients = async () => {
      const res = await fetch(
        `/api/patients?page=${page}&limit=${limit}&search=${search}&issue=${selectedIssue}&sort=${sort}`
      );
      const data = await res.json();
      setPatients(data.data);
      setTotal(data.total);
    };
    fetchPatients();
  }, [page, limit, search, selectedIssue, sort]);

  return (
    <main className="min-h-screen bg-gray-50">
      <Header total={total} onDownload={() => {}} onAdd={() => {}} />

      <div className="max-w-[1200px] mx-auto px-6 py-6">
        <Tabs view={view} onChange={setView} />

        <Filters
          issues={issues}
          selected={selectedIssue}
          onSelect={setSelectedIssue}
          sort={sort}
          onSort={setSort}
        />

        <div className="mt-6">
          {view === "table" ? (
            <PatientTable items={patients} />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {patients.map((p) => (
                <PatientCard key={p.patient_id} p={p} />
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <Pagination page={page} onPage={setPage} total={total} limit={limit} />
        </div>
      </div>
    </main>
  );
}

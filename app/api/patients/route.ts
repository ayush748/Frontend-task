// app/api/patients/route.ts
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

type Contact = { address?: string | null; number?: string | null; email?: string | null };
type Patient = {
  patient_id: number;
  patient_name: string;
  age?: number;
  photo_url?: string | null;
  contact: Contact[];
  medical_issue?: string | null;
};

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const searchParams = url.searchParams;
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const limit = Math.max(1, Math.min(200, parseInt(searchParams.get("limit") || "20", 10)));
    const search = (searchParams.get("search") || "").toLowerCase().trim();
    const issue = (searchParams.get("issue") || "").toLowerCase().trim();
    const sort = (searchParams.get("sort") || "").trim();
    const meta = searchParams.get("meta") || "";

    const filePath = path.join(process.cwd(), "public", "data", "patients.json");
    if (!fs.existsSync(filePath)) {
      return NextResponse.json({ error: "Data file not found." }, { status: 500 });
    }

    const raw = fs.readFileSync(filePath, "utf8");
    const all: Patient[] = JSON.parse(raw);

    if (meta === "issues") {
      const set = new Set<string>();
      all.forEach((p) => { if (p.medical_issue) set.add(p.medical_issue); });
      return NextResponse.json({ issues: Array.from(set).sort() });
    }

    let filtered = all.slice();

    if (search) {
      filtered = filtered.filter((p) => (p.patient_name || "").toLowerCase().includes(search));
    }

    if (issue) {
      filtered = filtered.filter((p) => ((p.medical_issue || "").toLowerCase()) === issue);
    }

    // sorting
    if (sort) {
      if (sort === "age_asc") filtered.sort((a, b) => (a.age ?? 0) - (b.age ?? 0));
      else if (sort === "age_desc") filtered.sort((a, b) => (b.age ?? 0) - (a.age ?? 0));
      else if (sort === "name_asc") filtered.sort((a, b) => (a.patient_name || "").localeCompare(b.patient_name || ""));
      else if (sort === "name_desc") filtered.sort((a, b) => (b.patient_name || "").localeCompare(a.patient_name || ""));
    }

    const total = filtered.length;
    const start = (page - 1) * limit;
    const data = filtered.slice(start, start + limit);

    return NextResponse.json({ total, page, limit, data });
  } catch (err) {
    console.error("patients api error", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

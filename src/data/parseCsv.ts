import Papa from "papaparse";
import type { EvalRow, EvaluationSummary } from "../types";

const CSV_BASE = "/Evaluation CSVs";

/** List of CSV filenames in public/Evaluation CSVs (update if you add more). */
export const EVALUATION_CSV_FILES = [
  "CHEM_001_17808 Fall 2024.csv",
  "CHEM_001_28297 Spring 2024.csv",
  "CHEM_001_28718 Spring 2024.csv",
  "CHEM_002_15559 Fall 2025.csv",
  "CHEM_002_18405 Fall 2025.csv",
  "CHEM_020_14145 Fall 2024.csv",
  "CHEM_020_14145 Fall 2025.csv",
  "CHEM_020_17689 Fall 2024.csv",
  "CHEM_020_17689 Fall 2025.csv",
  "CHEM_020_24795 Spring 2024.csv",
  "CHEM_020_28569 Spring 2024.csv",
];

function parseSemester(filename: string): { course: string; sectionId: string; semester: string } {
  const base = filename.replace(/\.csv$/i, "").replace(/\.pdf$/i, "");
  const match = base.match(/^([A-Z]+)_(\d+)_(\d+)\s+(.+)$/);
  if (match) {
    const [, subject, num, sectionId, semester] = match;
    return { course: `${subject} ${num}`, sectionId, semester: semester.trim() };
  }
  return { course: base, sectionId: "", semester: "" };
}

/** Parse one CSV file and return an EvaluationSummary. */
export function parseEvaluationCsv(csvText: string, filename: string): EvaluationSummary | null {
  const parsed = Papa.parse<EvalRow>(csvText, { header: true, skipEmptyLines: true });
  const rows = parsed.data;
  if (!rows.length) return null;

  const ratingRows = rows.filter((r) => r.section === "rating" && r.question_number);
  const means: Record<number, number> = {};
  let responseRatePercent = 0;
  let nResponded = 0;
  let nTotal = 0;

  const seen = new Set<string>();
  for (const row of ratingRows) {
    const q = parseInt(row.question_number, 10);
    if (q >= 1 && q <= 20 && !seen.has(row.question_number)) {
      seen.add(row.question_number);
      const mean = parseFloat(row.mean);
      if (!Number.isNaN(mean)) means[q] = mean;
    }
    if (row.n_responded && row.n_total) {
      nResponded = parseInt(row.n_responded, 10) || nResponded;
      nTotal = parseInt(row.n_total, 10) || nTotal;
      const rate = parseFloat(row.response_rate_percent);
      if (!Number.isNaN(rate)) responseRatePercent = rate;
    }
  }

  const values = Object.values(means);
  const overallMean = values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0;
  const { course, sectionId, semester } = parseSemester(filename);
  const label = [course, semester].filter(Boolean).join(" · ");

  return {
    file: filename,
    label,
    course,
    sectionId,
    semester,
    means,
    overallMean,
    responseRatePercent,
    nResponded,
    nTotal,
  };
}

/** Fetch and parse one evaluation file. */
export async function loadEvaluation(filename: string): Promise<EvaluationSummary | null> {
  const url = `${CSV_BASE}/${encodeURIComponent(filename)}`;
  const res = await fetch(url);
  if (!res.ok) return null;
  const text = await res.text();
  return parseEvaluationCsv(text, filename);
}

/** Semester string to sort key: [year, season] with Spring=0, Fall=1 (unknown=0). */
function semesterSortKey(semester: string): [number, number] {
  const m = semester.match(/(?:Spring|Fall)\s*(\d{4})/i);
  if (!m) return [0, 0];
  const year = parseInt(m[1], 10);
  const isFall = /fall/i.test(semester);
  return [year, isFall ? 1 : 0];
}

/** Sort evaluations by year (asc), then semester (Spring before Fall), then course, then section. */
export function sortEvaluationsBySemester(
  evaluations: EvaluationSummary[]
): EvaluationSummary[] {
  return [...evaluations].sort((a, b) => {
    const [yearA, seasonA] = semesterSortKey(a.semester);
    const [yearB, seasonB] = semesterSortKey(b.semester);
    if (yearA !== yearB) return yearA - yearB;
    if (seasonA !== seasonB) return seasonA - seasonB;
    if (a.course !== b.course) return a.course.localeCompare(b.course);
    return (a.sectionId || "").localeCompare(b.sectionId || "");
  });
}

/** Load all evaluation CSVs. */
export async function loadAllEvaluations(): Promise<EvaluationSummary[]> {
  const results = await Promise.all(
    EVALUATION_CSV_FILES.map((f) => loadEvaluation(f))
  );
  const list = results.filter((r): r is EvaluationSummary => r != null);
  return sortEvaluationsBySemester(list);
}

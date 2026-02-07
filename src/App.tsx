import { useState, useEffect } from "react";
import { loadAllEvaluations } from "./data/parseCsv";
import type { EvaluationSummary } from "./types";
import { SemesterSelector } from "./components/SemesterSelector";
import { RadarChart } from "./components/RadarChart";
import { GroupedRadarChart } from "./components/GroupedRadarChart";
import { SummaryTable } from "./components/SummaryTable";
import "./App.css";

function App() {
  const [all, setAll] = useState<EvaluationSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<EvaluationSummary[]>([]);

  useEffect(() => {
    loadAllEvaluations()
      .then((data) => {
        setAll(data);
        setError(null);
      })
      .catch((e) => setError(e?.message ?? "Unknown error"))
      .finally(() => setLoading(false));
  }, []);

  const toggleSelection = (s: EvaluationSummary) => {
    setSelected((prev) =>
      prev.some((x) => x.file === s.file)
        ? prev.filter((x) => x.file !== s.file)
        : [...prev, s]
    );
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Evaluation Dashboard</h1>
        <p>View and compare course evaluation data by semester</p>
      </header>

      <main className="app-main">
        <SemesterSelector
          all={all}
          selected={selected}
          onToggle={toggleSelection}
          loading={loading}
          error={error}
        />

        <section className="section">
          <h2>20 question categories — Radar chart</h2>
          <RadarChart selected={selected} />
        </section>

        <section className="section">
          <h2>Grouped categories (rank-choice) — Radar chart</h2>
          <p className="section-desc">
            Course Structures & Organization (1, 2, 3, 10, 15, 18) · Student Engagement & Interaction (4, 5, 6, 7, 17) · Overall Satisfaction & Recommendation (19, 20) · Instructor Expertise & Professionalism (12, 13, 14, 16) · Instructor Communication & Clarity (8, 9, 11)
          </p>
          <GroupedRadarChart selected={selected} />
        </section>

        <section className="section">
          <h2>Summary table</h2>
          <SummaryTable selected={selected} />
        </section>
      </main>
    </div>
  );
}

export default App;

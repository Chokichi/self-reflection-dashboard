import type { EvaluationSummary } from "../types";

interface Props {
  all: EvaluationSummary[];
  selected: EvaluationSummary[];
  onToggle: (s: EvaluationSummary) => void;
  loading: boolean;
  error: string | null;
}

export function SemesterSelector({ all, selected, onToggle, loading, error }: Props) {
  const isSelected = (s: EvaluationSummary) =>
    selected.some((x) => x.file === s.file);

  const displayLabel = (s: EvaluationSummary) =>
    s.sectionId ? `${s.label} (${s.sectionId})` : s.label;

  if (error) {
    return (
      <div className="selector-error">
        Failed to load evaluations: {error}. Make sure the Evaluation CSVs folder is in <code>public/</code>.
      </div>
    );
  }

  if (loading) {
    return <div className="selector-loading">Loading evaluation data…</div>;
  }

  return (
    <div className="semester-selector">
      <h2>Compare semesters</h2>
      <p className="selector-hint">Select one or more to view summary and radar chart.</p>
      <div className="selector-grid">
        {all.map((s) => {
          const checked = isSelected(s);
          return (
            <label key={s.file} className="selector-card">
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggle(s)}
              />
              <span className="card-label">{displayLabel(s)}</span>
              <span className="card-meta">
                {s.nResponded}/{s.nTotal} · {s.overallMean.toFixed(2)} avg
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

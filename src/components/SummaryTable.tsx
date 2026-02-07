import type { EvaluationSummary } from "../types";
import { QUESTION_LABELS } from "../types";

interface Props {
  selected: EvaluationSummary[];
}

export function SummaryTable({ selected }: Props) {
  if (selected.length === 0) {
    return (
      <p className="summary-empty">Select semesters above to see the summary table.</p>
    );
  }

  const displayLabel = (s: EvaluationSummary) =>
    s.sectionId ? `${s.label} (${s.sectionId})` : s.label;

  return (
    <div className="summary-table-wrap">
      <table className="summary-table">
        <thead>
          <tr>
            <th>Semester / Course</th>
            <th>Response rate</th>
            <th>n</th>
            <th>Overall mean</th>
            {Array.from({ length: 20 }, (_, i) => (
              <th key={i} title={QUESTION_LABELS[i + 1]}>
                Q{i + 1}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {selected.map((s) => (
            <tr key={s.file}>
              <td className="label-cell">{displayLabel(s)}</td>
              <td>{s.responseRatePercent.toFixed(1)}%</td>
              <td>{s.nResponded} / {s.nTotal}</td>
              <td className="overall">{s.overallMean.toFixed(2)}</td>
              {Array.from({ length: 20 }, (_, i) => (
                <td key={i}>{(s.means[i + 1] ?? 0).toFixed(2)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

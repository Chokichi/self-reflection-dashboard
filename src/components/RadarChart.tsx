import {
  Radar,
  RadarChart as RechartsRadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";
import type { EvaluationSummary } from "../types";
import { QUESTION_LABELS } from "../types";

const COLORS = [
  "#2563eb",
  "#dc2626",
  "#16a34a",
  "#ca8a04",
  "#9333ea",
  "#0d9488",
  "#ea580c",
  "#4f46e5",
];

type RadarDataPoint = Record<string, string | number>;

interface Props {
  selected: EvaluationSummary[];
}

export function RadarChart({ selected }: Props) {
  if (selected.length === 0) {
    return (
      <div className="radar-placeholder">
        Select one or more semesters above to compare on the radar chart.
      </div>
    );
  }

  const data: RadarDataPoint[] = [];
  for (let q = 1; q <= 20; q++) {
    const point: RadarDataPoint = {
      subject: QUESTION_LABELS[q] ?? `Q${q}`,
      fullMark: 4,
    };
    selected.forEach((s) => {
      point[s.file] = s.means[q] ?? 0;
    });
    data.push(point);
  }

  const seriesName = (s: { label: string; sectionId: string }) =>
    s.sectionId ? `${s.label} (${s.sectionId})` : s.label;

  return (
    <div className="radar-wrap">
      <ResponsiveContainer width="100%" height={500}>
        <RechartsRadarChart data={data}>
          <PolarGrid />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fontSize: 11 }}
            tickLine={false}
          />
          <PolarRadiusAxis angle={90} domain={[1, 4]} tick={{ fontSize: 10 }} />
          {selected.map((s, idx) => (
            <Radar
              key={s.file}
              name={seriesName(s)}
              dataKey={s.file}
              stroke={COLORS[idx % COLORS.length]}
              fill={COLORS[idx % COLORS.length]}
              fillOpacity={0.2}
              strokeWidth={2}
            />
          ))}
          <Tooltip
            formatter={(value: number | undefined) => (value != null ? value.toFixed(2) : "")}
            contentStyle={{ borderRadius: 8 }}
          />
          <Legend />
        </RechartsRadarChart>
      </ResponsiveContainer>
    </div>
  );
}

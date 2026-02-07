/** One row from the evaluation CSV (rating or written). */
export interface EvalRow {
  class_semester: string;
  section: string;
  question_number: string;
  question_text: string;
  response_option: string;
  weight: string;
  frequency: string;
  percent: string;
  response_rate_percent: string;
  n_responded: string;
  n_total: string;
  mean: string;
  std: string;
  median: string;
  written_response: string;
}

/** Parsed evaluation for one CSV file: 20 rating question means + metadata. */
export interface EvaluationSummary {
  /** Original filename (e.g. "CHEM_001_17808 Fall 2024.csv") */
  file: string;
  /** Display label: "CHEM 001 · Fall 2024" */
  label: string;
  /** Course code, e.g. "CHEM 001" */
  course: string;
  /** Section id from filename, e.g. "17808" */
  sectionId: string;
  /** Semester string, e.g. "Fall 2024" */
  semester: string;
  /** Mean score for each of the 20 rating questions (1–4 scale). */
  means: Record<number, number>;
  /** Overall mean across all 20 questions. */
  overallMean: number;
  responseRatePercent: number;
  nResponded: number;
  nTotal: number;
}

/** Grouped categories for the rank-choice radar chart (question numbers per group). */
export const GROUPED_CATEGORIES: { name: string; questions: number[] }[] = [
  { name: "Course Structures & Organization", questions: [1, 2, 3, 10, 15, 18] },
  { name: "Student Engagement & Interaction", questions: [4, 5, 6, 7, 17] },
  { name: "Overall Satisfaction & Recommendation", questions: [19, 20] },
  { name: "Instructor Expertise & Professionalism", questions: [12, 13, 14, 16] },
  { name: "Instructor Communication & Clarity", questions: [8, 9, 11] },
];

/** Short labels for the 20 questions (for radar axes). */
export const QUESTION_LABELS: Record<number, string> = {
  1: "Materials helpful",
  2: "Objectives met",
  3: "Well organized",
  4: "Opportunity to ask",
  5: "Personal assistance",
  6: "Encouraged interaction",
  7: "Questions covered",
  8: "Clear answers",
  9: "Receptive to views",
  10: "Enough time",
  11: "Effective methods",
  12: "Knowledgeable",
  13: "Enthusiastic",
  14: "Shows respect",
  15: "Accurate results",
  16: "Accommodating",
  17: "Proper atmosphere",
  18: "Beneficial to goals",
  19: "Recommend instructor",
  20: "Recommend course",
};

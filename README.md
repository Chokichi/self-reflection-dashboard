# Evaluation Dashboard

Interactive React dashboard for viewing and comparing course evaluation data from the **Evaluation CSVs** folder.

## Features

- **Semester comparison** — Select one or more semesters/courses to compare.
- **Radar chart** — Visualize all 20 question categories (1–4 scale) for selected evaluations.
- **Summary table** — Response rate, sample size, overall mean, and per-question means.

## Setup

1. Ensure evaluation CSVs are in `public/Evaluation CSVs/`. The project copies from the parent `Evaluation CSVs/` folder when you first set up; if you add new CSV files, either copy them into `public/Evaluation CSVs/` or add their filenames to `src/data/parseCsv.ts` in `EVALUATION_CSV_FILES` and copy the file into public.
2. Install and run:

```bash
npm install
npm run dev
```

Open the URL shown (e.g. http://localhost:5173).

## Adding more CSVs

1. Copy new CSV files into `public/Evaluation CSVs/`.
2. Add each filename to the `EVALUATION_CSV_FILES` array in `src/data/parseCsv.ts`.

## Build

```bash
npm run build
```

Output is in `dist/`.

import type { QuizQuestion } from "./types";

// Loads every file named q001.ts, q002.ts, ... from this folder automatically.
// To add a question, create a new qNNN.ts file that default-exports a QuizQuestion.
const modules = import.meta.glob<QuizQuestion>("./q*.ts", {
  eager: true,
  import: "default",
});

export const QUESTIONS: QuizQuestion[] = Object.values(modules).sort(
  (a, b) => a.id - b.id,
);

export type { OptionKey, QuizOption, QuizQuestion } from "./types";

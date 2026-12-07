export type OptionKey = "A" | "B" | "C" | "D" | "E";

export interface QuizOption {
  key: OptionKey;
  /**
   * Option text. Use an array to show it as a bulleted list.
   * Wrap technical names in backticks (`like this`) to show them in a code font.
   */
  text: string | string[];
  /** Why this option is wrong (leave empty for the correct option). */
  whyWrong: string;
}

export interface QuizQuestion {
  id: number;
  category: string;
  question: string;
  options: QuizOption[];
  /** One key for a single-answer question, or several keys for a "select N" question. */
  correctKey: OptionKey | OptionKey[];
  /** Why the correct option is correct. */
  correctExplanation: string;
}

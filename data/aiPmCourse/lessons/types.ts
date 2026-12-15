export interface QuizQuestion {
  q: string;
  options: { text: string; why: string }[];
  answer: number[]; // indexes of the correct options
  multi?: boolean; // "Select all that apply"
}

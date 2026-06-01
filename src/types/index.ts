export type Subject = '국어' | '영어' | '수학' | '과학' | '역사';
export type Difficulty = '상' | '중' | '하';

export interface Problem {
  question: string;
  choices?: string[];
  answer: string;
  explanation: string;
}

export interface FillInBlankProblem {
  sentence: string;
  answer: string;
}

export interface AnalysisResult {
  topic: string;
  concepts: string[];
  difficulty: Difficulty;
  problems: Problem[];
  fillInBlank: FillInBlankProblem[];
}

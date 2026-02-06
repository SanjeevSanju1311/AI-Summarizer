
export enum QuizType {
  MCQ = 'MCQ',
  SHORT_ANSWER = 'SHORT_ANSWER'
}

export interface QuizQuestion {
  id: string;
  type: QuizType;
  question: string;
  options?: string[]; // Only for MCQ
  correctAnswer: string;
  explanation: string;
}

export interface SummaryData {
  title: string;
  keyConcepts: string[];
  detailedSummary: string;
  conclusion: string;
}

export interface QuizResult {
  score: number;
  total: number;
  correctAnswers: number;
  feedback: string;
  performanceData: { name: string; value: number }[];
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  summary: SummaryData;
  quiz: QuizQuestion[];
  results: QuizResult | null;
}

export interface AppState {
  isProcessing: boolean;
  summary: SummaryData | null;
  quiz: QuizQuestion[] | null;
  results: QuizResult | null;
  history: HistoryItem[];
  error: string | null;
}

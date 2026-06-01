export interface ChatMessage {
  id: string;
  content: string;
  role: "user" | "assistant" | "system";
  createdAt: Date;
}

export interface InterviewSession {
  id: string;
  title: string;
  status: "SCHEDULED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";
  difficulty: "EASY" | "MEDIUM" | "HARD";
  language: string;
  duration: number;
  score?: number;
  feedback?: string;
  startedAt?: Date;
  completedAt?: Date;
  createdAt: Date;
}

export interface CodeExecutionResult {
  output: string;
  error?: string;
  executionTime: number;
  success: boolean;
}

export interface CodingChallengeType {
  id: string;
  title: string;
  description: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  starterCode?: string;
  language: string;
  testCases?: string;
}

export interface AnalyticsData {
  totalInterviews: number;
  completedInterviews: number;
  averageScore: number;
  totalCodingTime: number;
  successRate: number;
  languageDistribution: { language: string; count: number }[];
  scoreHistory: { date: string; score: number }[];
  difficultyDistribution: { difficulty: string; count: number }[];
}

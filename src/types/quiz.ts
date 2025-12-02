export type Exam = {
  examId: string;
  name: string;
  description: string;
  durationMinutes: number;
  totalQuestions: number;
  subject: string;
};

export type OptionId = "A" | "B" | "C" | "D";

export type Option = {
  id: OptionId;
  text: string;
};

export type Question = {
  id: string;
  examId: string;
  text: string;
  options: Option[];
  correctOptionId: OptionId;
  topic: string;
  subTopic?: string;
  difficulty: "easy" | "medium" | "hard";
  year?: number;
  source?: string;
};

export type QuizResult = {
  examId: string;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  skippedCount: number;
  percentage: number;
  topicBreakdown: Record<
    string,
    {
      attempted: number;
      correct: number;
    }
  >;
};
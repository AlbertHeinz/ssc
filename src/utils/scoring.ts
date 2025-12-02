import { Question, QuizResult, OptionId } from '../types/quiz';

export function calculateQuizResult(
  examId: string,
  questions: Question[],
  selected: Record<string, OptionId | null>
): QuizResult {
  let correctCount = 0;
  let incorrectCount = 0;
  let skippedCount = 0;
  const topicBreakdown: Record<string, { attempted: number; correct: number }> = {};

  questions.forEach(question => {
    const selectedOption = selected[question.id];
    const topic = question.topic;
    
    if (!topicBreakdown[topic]) {
      topicBreakdown[topic] = { attempted: 0, correct: 0 };
    }
    
    if (selectedOption === null || selectedOption === undefined) {
      skippedCount++;
    } else if (selectedOption === question.correctOptionId) {
      correctCount++;
      topicBreakdown[topic].attempted++;
      topicBreakdown[topic].correct++;
    } else {
      incorrectCount++;
      topicBreakdown[topic].attempted++;
    }
  });

  const percentage = (correctCount / questions.length) * 100;

  return {
    examId,
    totalQuestions: questions.length,
    correctCount,
    incorrectCount,
    skippedCount,
    percentage: parseFloat(percentage.toFixed(2)),
    topicBreakdown,
  };
}
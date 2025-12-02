import { Exam, Question } from '../types/quiz';
import {
  getExamsFromExcel,
  getQuestionsForExamFromExcel
} from './excelDataSource';

export async function fetchExams(): Promise<Exam[]> {
  return getExamsFromExcel();
}

export async function fetchQuestionsForExam(
  examId: string
): Promise<Question[]> {
  return getQuestionsForExamFromExcel(examId);
}
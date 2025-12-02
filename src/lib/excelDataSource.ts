// // import * as XLSX from 'xlsx';
// // import { Exam, Question, OptionId } from '../types/quiz';

// // let cachedWorkbook: XLSX.WorkBook | null = null;

// // async function loadWorkbook(): Promise<XLSX.WorkBook> {
// //   if (cachedWorkbook) {
// //     return cachedWorkbook;
// //   }

// //   try {
// //     const response = await fetch('/data/ssc_papers.xlsx');
// //     if (!response.ok) {
// //       throw new Error(`Failed to load Excel file: ${response.status} ${response.statusText}`);
// //     }
    
// //     const arrayBuffer = await response.arrayBuffer();
// //     const workbook = XLSX.read(arrayBuffer, { type: 'array' });
// //     cachedWorkbook = workbook;
// //     return workbook;
// //   } catch (error) {
// //     console.error('Error loading Excel file:', error);
// //     throw error;
// //   }
// // }

// // export async function getExamsFromExcel(): Promise<Exam[]> {
// //   const workbook = await loadWorkbook();
// //   const examsSheet = workbook.Sheets['Exams'];
  
// //   if (!examsSheet) {
// //     throw new Error('"Exams" sheet not found in the Excel file');
// //   }
  
// //   const rows = XLSX.utils.sheet_to_json(examsSheet);
  
// //   return rows.map((row: any) => ({
// //     examId: row.exam_id || '',
// //     name: row.name || '',
// //     description: row.description || '',
// //     durationMinutes: Number(row.duration_minutes) || 0,
// //     totalQuestions: Number(row.total_questions) || 0,
// //     subject: row.subject || '',
// //   }));
// // }

// // export async function getQuestionsForExamFromExcel(examId: string): Promise<Question[]> {
// //   const workbook = await loadWorkbook();
// //   const questionsSheet = workbook.Sheets['Questions'];
  
// //   if (!questionsSheet) {
// //     throw new Error('"Questions" sheet not found in the Excel file');
// //   }
  
// //   const rows = XLSX.utils.sheet_to_json(questionsSheet);
// //   const examQuestions = rows.filter((row: any) => row.exam_id === examId);
  
// //   return examQuestions.map((row: any) => {
// //     const options: Option[] = [
// //       { id: 'A', text: row.option_a || '' },
// //       { id: 'B', text: row.option_b || '' },
// //       { id: 'C', text: row.option_c || '' },
// //       { id: 'D', text: row.option_d || '' },
// //     ];
    
// //     return {
// //       id: row.question_id || '',
// //       examId: row.exam_id || '',
// //       text: row.question_text || '',
// //       options,
// //       correctOptionId: (row.correct_option || 'A') as OptionId,
// //       topic: row.topic || '',
// //       subTopic: row.sub_topic,
// //       difficulty: (row.difficulty || 'medium') as 'easy' | 'medium' | 'hard',
// //       year: row.year ? Number(row.year) : undefined,
// //       source: row.source,
// //     };
// //   });
// // }
// import * as XLSX from 'xlsx';
// import { Exam, Question, OptionId } from '../types/quiz';

// let cachedWorkbook: XLSX.WorkBook | null = null;

// // Mock data for when Excel file is not available
// const mockExams: Exam[] = [
//   {
//     examId: 'ssc_cgl_2021_t1_p1',
//     name: 'SSC CGL 2021 Tier-1 Paper 1',
//     description: 'Memory-based paper with 10 questions',
//     durationMinutes: 10,
//     totalQuestions: 10,
//     subject: 'General Awareness'
//   },
//   {
//     examId: 'ssc_chsl_2022_p1',
//     name: 'SSC CHSL 2022 Paper 1 (Mock)',
//     description: 'Mock based on SSC pattern',
//     durationMinutes: 10,
//     totalQuestions: 5,
//     subject: 'Mixed'
//   }
// ];

// const mockQuestions: Question[] = [
//   // SSC CGL 2021 questions
//   {
//     id: 'q1',
//     examId: 'ssc_cgl_2021_t1_p1',
//     text: 'Who is known as the "Father of the Indian Constitution"?',
//     options: [
//       { id: 'A', text: 'Mahatma Gandhi' },
//       { id: 'B', text: 'Jawaharlal Nehru' },
//       { id: 'C', text: 'B.R. Ambedkar' },
//       { id: 'D', text: 'Sardar Patel' }
//     ],
//     correctOptionId: 'C',
//     topic: 'Polity',
//     subTopic: 'Constitutional Bodies',
//     difficulty: 'easy',
//     year: 2021,
//     source: 'SSC CGL 2021'
//   },
//   {
//     id: 'q2',
//     examId: 'ssc_cgl_2021_t1_p1',
//     text: 'The "Doctrine of Lapse" was introduced by which Governor-General?',
//     options: [
//       { id: 'A', text: 'Lord Dalhousie' },
//       { id: 'B', text: 'Lord Wellesley' },
//       { id: 'C', text: 'Lord Cornwallis' },
//       { id: 'D', text: 'Lord Canning' }
//     ],
//     correctOptionId: 'A',
//     topic: 'History',
//     subTopic: 'British Rule',
//     difficulty: 'medium',
//     year: 2021,
//     source: 'SSC CGL 2021'
//   },
//   {
//     id: 'q3',
//     examId: 'ssc_cgl_2021_t1_p1',
//     text: 'Which river is known as the "Sorrow of Bengal"?',
//     options: [
//       { id: 'A', text: 'Ganga' },
//       { id: 'B', text: 'Brahmaputra' },
//       { id: 'C', text: 'Damodar' },
//       { id: 'D', text: 'Hooghly' }
//     ],
//     correctOptionId: 'C',
//     topic: 'Geography',
//     subTopic: 'Indian Rivers',
//     difficulty: 'easy',
//     year: 2021,
//     source: 'SSC CGL 2021'
//   },
//   {
//     id: 'q4',
//     examId: 'ssc_cgl_2021_t1_p1',
//     text: 'Who wrote the book "Discovery of India"?',
//     options: [
//       { id: 'A', text: 'Rabindranath Tagore' },
//       { id: 'B', text: 'Jawaharlal Nehru' },
//       { id: 'C', text: 'Mahatma Gandhi' },
//       { id: 'D', text: 'Sarojini Naidu' }
//     ],
//     correctOptionId: 'B',
//     topic: 'History',
//     subTopic: 'Modern India',
//     difficulty: 'easy',
//     year: 2021,
//     source: 'SSC CGL 2021'
//   },
//   {
//     id: 'q5',
//     examId: 'ssc_cgl_2021_t1_p1',
//     text: 'Which article of the Indian Constitution deals with the right to equality?',
//     options: [
//       { id: 'A', text: 'Article 14' },
//       { id: 'B', text: 'Article 19' },
//       { id: 'C', text: 'Article 21' },
//       { id: 'D', text: 'Article 32' }
//     ],
//     correctOptionId: 'A',
//     topic: 'Polity',
//     subTopic: 'Fundamental Rights',
//     difficulty: 'medium',
//     year: 2021,
//     source: 'SSC CGL 2021'
//   },
//   {
//     id: 'q6',
//     examId: 'ssc_cgl_2021_t1_p1',
//     text: 'The currency of Japan is?',
//     options: [
//       { id: 'A', text: 'Yuan' },
//       { id: 'B', text: 'Won' },
//       { id: 'C', text: 'Yen' },
//       { id: 'D', text: 'Ringgit' }
//     ],
//     correctOptionId: 'C',
//     topic: 'Economics',
//     subTopic: 'Currency',
//     difficulty: 'easy',
//     year: 2021,
//     source: 'SSC CGL 2021'
//   },
//   {
//     id: 'q7',
//     examId: 'ssc_cgl_2021_t1_p1',
//     text: 'Which planet is known as the "Red Planet"?',
//     options: [
//       { id: 'A', text: 'Venus' },
//       { id: 'B', text: 'Mars' },
//       { id: 'C', text: 'Jupiter' },
//       { id: 'D', text: 'Saturn' }
//     ],
//     correctOptionId: 'B',
//     topic: 'Science',
//     subTopic: 'Astronomy',
//     difficulty: 'easy',
//     year: 2021,
//     source: 'SSC CGL 2021'
//   },
//   {
//     id: 'q8',
//     examId: 'ssc_cgl_2021_t1_p1',
//     text: 'Who was the first woman Prime Minister of India?',
//     options: [
//       { id: 'A', text: 'Sarojini Naidu' },
//       { id: 'B', text: 'Vijaya Lakshmi Pandit' },
//       { id: 'C', text: 'Indira Gandhi' },
//       { id: 'D', text: 'Sonia Gandhi' }
//     ],
//     correctOptionId: 'C',
//     topic: 'Polity',
//     subTopic: 'Political Leaders',
//     difficulty: 'easy',
//     year: 2021,
//     source: 'SSC CGL 2021'
//   },
//   {
//     id: 'q9',
//     examId: 'ssc_cgl_2021_t1_p1',
//     text: 'The "Gateway of India" is located in which city?',
//     options: [
//       { id: 'A', text: 'Delhi' },
//       { id: 'B', text: 'Mumbai' },
//       { id: 'C', text: 'Kolkata' },
//       { id: 'D', text: 'Chennai' }
//     ],
//     correctOptionId: 'B',
//     topic: 'Geography',
//     subTopic: 'Indian Monuments',
//     difficulty: 'easy',
//     year: 2021,
//     source: 'SSC CGL 2021'
//   },
//   {
//     id: 'q10',
//     examId: 'ssc_cgl_2021_t1_p1',
//     text: 'Which vitamin is also known as ascorbic acid?',
//     options: [
//       { id: 'A', text: 'Vitamin A' },
//       { id: 'B', text: 'Vitamin B12' },
//       { id: 'C', text: 'Vitamin C' },
//       { id: 'D', text: 'Vitamin D' }
//     ],
//     correctOptionId: 'C',
//     topic: 'Science',
//     subTopic: 'Biology',
//     difficulty: 'medium',
//     year: 2021,
//     source: 'SSC CGL 2021'
//   },

//   // SSC CHSL 2022 questions
//   {
//     id: 'q11',
//     examId: 'ssc_chsl_2022_p1',
//     text: 'What is the capital of France?',
//     options: [
//       { id: 'A', text: 'London' },
//       { id: 'B', text: 'Berlin' },
//       { id: 'C', text: 'Paris' },
//       { id: 'D', text: 'Madrid' }
//     ],
//     correctOptionId: 'C',
//     topic: 'General Knowledge',
//     subTopic: 'World Capitals',
//     difficulty: 'easy',
//     year: 2022,
//     source: 'SSC CHSL 2022'
//   },
//   {
//     id: 'q12',
//     examId: 'ssc_chsl_2022_p1',
//     text: 'Which is the largest ocean in the world?',
//     options: [
//       { id: 'A', text: 'Atlantic Ocean' },
//       { id: 'B', text: 'Indian Ocean' },
//       { id: 'C', text: 'Arctic Ocean' },
//       { id: 'D', text: 'Pacific Ocean' }
//     ],
//     correctOptionId: 'D',
//     topic: 'Geography',
//     subTopic: 'World Geography',
//     difficulty: 'easy',
//     year: 2022,
//     source: 'SSC CHSL 2022'
//   },
//   {
//     id: 'q13',
//     examId: 'ssc_chsl_2022_p1',
//     text: 'Who painted the Mona Lisa?',
//     options: [
//       { id: 'A', text: 'Vincent van Gogh' },
//       { id: 'B', text: 'Leonardo da Vinci' },
//       { id: 'C', text: 'Pablo Picasso' },
//       { id: 'D', text: 'Michelangelo' }
//     ],
//     correctOptionId: 'B',
//     topic: 'Art & Culture',
//     subTopic: 'Famous Paintings',
//     difficulty: 'easy',
//     year: 2022,
//     source: 'SSC CHSL 2022'
//   },
//   {
//     id: 'q14',
//     examId: 'ssc_chsl_2022_p1',
//     text: 'Which gas do plants absorb during photosynthesis?',
//     options: [
//       { id: 'A', text: 'Oxygen' },
//       { id: 'B', text: 'Carbon Dioxide' },
//       { id: 'C', text: 'Nitrogen' },
//       { id: 'D', text: 'Hydrogen' }
//     ],
//     correctOptionId: 'B',
//     topic: 'Science',
//     subTopic: 'Biology',
//     difficulty: 'easy',
//     year: 2022,
//     source: 'SSC CHSL 2022'
//   },
//   {
//     id: 'q15',
//     examId: 'ssc_chsl_2022_p1',
//     text: 'What is the chemical symbol for gold?',
//     options: [
//       { id: 'A', text: 'Go' },
//       { id: 'B', text: 'Gd' },
//       { id: 'C', text: 'Au' },
//       { id: 'D', text: 'Ag' }
//     ],
//     correctOptionId: 'C',
//     topic: 'Science',
//     subTopic: 'Chemistry',
//     difficulty: 'easy',
//     year: 2022,
//     source: 'SSC CHSL 2022'
//   }
// ];

// async function loadWorkbook(): Promise<XLSX.WorkBook> {
//   if (cachedWorkbook) {
//     return cachedWorkbook;
//   }

//   try {
//     const response = await fetch('/data/ssc_papers.xlsx');
//     if (!response.ok) {
//       throw new Error(`Failed to load Excel file: ${response.status} ${response.statusText}`);
//     }
    
//     const arrayBuffer = await response.arrayBuffer();
//     const workbook = XLSX.read(arrayBuffer, { type: 'array' });
//     cachedWorkbook = workbook;
//     return workbook;
//   } catch (error) {
//     console.log('Excel file not found, using mock data instead');
//     // Create a mock workbook
//     const mockWorkbook = XLSX.utils.book_new();
//     const examsSheet = XLSX.utils.json_to_sheet(mockExams.map(exam => ({
//       exam_id: exam.examId,
//       name: exam.name,
//       description: exam.description,
//       duration_minutes: exam.durationMinutes,
//       total_questions: exam.totalQuestions,
//       subject: exam.subject
//     })));
    
//     const questionsSheet = XLSX.utils.json_to_sheet(mockQuestions.map(q => ({
//       exam_id: q.examId,
//       question_id: q.id,
//       question_text: q.text,
//       option_a: q.options[0].text,
//       option_b: q.options[1].text,
//       option_c: q.options[2].text,
//       option_d: q.options[3].text,
//       correct_option: q.correctOptionId,
//       topic: q.topic,
//       sub_topic: q.subTopic || '',
//       difficulty: q.difficulty,
//       year: q.year || '',
//       source: q.source || ''
//     })));
    
//     XLSX.utils.book_append_sheet(mockWorkbook, examsSheet, 'Exams');
//     XLSX.utils.book_append_sheet(mockWorkbook, questionsSheet, 'Questions');
    
//     cachedWorkbook = mockWorkbook;
//     return mockWorkbook;
//   }
// }

// export async function getExamsFromExcel(): Promise<Exam[]> {
//   try {
//     const workbook = await loadWorkbook();
//     const examsSheet = workbook.Sheets['Exams'];
    
//     if (!examsSheet) {
//       throw new Error('"Exams" sheet not found in the Excel file');
//     }
    
//     const rows = XLSX.utils.sheet_to_json(examsSheet);
    
//     return rows.map((row: any) => ({
//       examId: row.exam_id || '',
//       name: row.name || '',
//       description: row.description || '',
//       durationMinutes: Number(row.duration_minutes) || 0,
//       totalQuestions: Number(row.total_questions) || 0,
//       subject: row.subject || '',
//     }));
//   } catch (error) {
//     console.error('Error reading exams from Excel, using mock data:', error);
//     return mockExams;
//   }
// }

// export async function getQuestionsForExamFromExcel(examId: string): Promise<Question[]> {
//   try {
//     const workbook = await loadWorkbook();
//     const questionsSheet = workbook.Sheets['Questions'];
    
//     if (!questionsSheet) {
//       throw new Error('"Questions" sheet not found in the Excel file');
//     }
    
//     const rows = XLSX.utils.sheet_to_json(questionsSheet);
//     const examQuestions = rows.filter((row: any) => row.exam_id === examId);
    
//     return examQuestions.map((row: any) => {
//       const options: Option[] = [
//         { id: 'A', text: row.option_a || '' },
//         { id: 'B', text: row.option_b || '' },
//         { id: 'C', text: row.option_c || '' },
//         { id: 'D', text: row.option_d || '' },
//       ];
      
//       return {
//         id: row.question_id || '',
//         examId: row.exam_id || '',
//         text: row.question_text || '',
//         options,
//         correctOptionId: (row.correct_option || 'A') as OptionId,
//         topic: row.topic || '',
//         subTopic: row.sub_topic,
//         difficulty: (row.difficulty || 'medium') as 'easy' | 'medium' | 'hard',
//         year: row.year ? Number(row.year) : undefined,
//         source: row.source,
//       };
//     });
//   } catch (error) {
//     console.error(`Error reading questions for exam ${examId} from Excel, using mock data:`, error);
//     return mockQuestions.filter(q => q.examId === examId);
//   }
// }
// We'll use a different approach if @types/xlsx is not available
import { Exam, Question, OptionId } from '../types/quiz';

// Declare XLSX as any to avoid type issues
declare const XLSX: any;

let cachedWorkbook: any = null;

// Mock data for when Excel file is not available
const mockExams: Exam[] = [
  {
    examId: 'ssc_cgl_2021_t1_p1',
    name: 'SSC CGL 2021 Tier-1 Paper 1',
    description: 'Memory-based paper with 10 questions',
    durationMinutes: 10,
    totalQuestions: 10,
    subject: 'General Awareness'
  },
  {
    examId: 'ssc_chsl_2022_p1',
    name: 'SSC CHSL 2022 Paper 1 (Mock)',
    description: 'Mock based on SSC pattern',
    durationMinutes: 10,
    totalQuestions: 5,
    subject: 'Mixed'
  }
];

const mockQuestions: Question[] = [
  // SSC CGL 2021 questions
  {
    id: 'q1',
    examId: 'ssc_cgl_2021_t1_p1',
    text: 'Who is known as the "Father of the Indian Constitution"?',
    options: [
      { id: 'A', text: 'Mahatma Gandhi' },
      { id: 'B', text: 'Jawaharlal Nehru' },
      { id: 'C', text: 'B.R. Ambedkar' },
      { id: 'D', text: 'Sardar Patel' }
    ],
    correctOptionId: 'C',
    topic: 'Polity',
    subTopic: 'Constitutional Bodies',
    difficulty: 'easy',
    year: 2021,
    source: 'SSC CGL 2021'
  },
  {
    id: 'q2',
    examId: 'ssc_cgl_2021_t1_p1',
    text: 'The "Doctrine of Lapse" was introduced by which Governor-General?',
    options: [
      { id: 'A', text: 'Lord Dalhousie' },
      { id: 'B', text: 'Lord Wellesley' },
      { id: 'C', text: 'Lord Cornwallis' },
      { id: 'D', text: 'Lord Canning' }
    ],
    correctOptionId: 'A',
    topic: 'History',
    subTopic: 'British Rule',
    difficulty: 'medium',
    year: 2021,
    source: 'SSC CGL 2021'
  },
  {
    id: 'q3',
    examId: 'ssc_cgl_2021_t1_p1',
    text: 'Which river is known as the "Sorrow of Bengal"?',
    options: [
      { id: 'A', text: 'Ganga' },
      { id: 'B', text: 'Brahmaputra' },
      { id: 'C', text: 'Damodar' },
      { id: 'D', text: 'Hooghly' }
    ],
    correctOptionId: 'C',
    topic: 'Geography',
    subTopic: 'Indian Rivers',
    difficulty: 'easy',
    year: 2021,
    source: 'SSC CGL 2021'
  },
  {
    id: 'q4',
    examId: 'ssc_cgl_2021_t1_p1',
    text: 'Who wrote the book "Discovery of India"?',
    options: [
      { id: 'A', text: 'Rabindranath Tagore' },
      { id: 'B', text: 'Jawaharlal Nehru' },
      { id: 'C', text: 'Mahatma Gandhi' },
      { id: 'D', text: 'Sarojini Naidu' }
    ],
    correctOptionId: 'B',
    topic: 'History',
    subTopic: 'Modern India',
    difficulty: 'easy',
    year: 2021,
    source: 'SSC CGL 2021'
  },
  {
    id: 'q5',
    examId: 'ssc_cgl_2021_t1_p1',
    text: 'Which article of the Indian Constitution deals with the right to equality?',
    options: [
      { id: 'A', text: 'Article 14' },
      { id: 'B', text: 'Article 19' },
      { id: 'C', text: 'Article 21' },
      { id: 'D', text: 'Article 32' }
    ],
    correctOptionId: 'A',
    topic: 'Polity',
    subTopic: 'Fundamental Rights',
    difficulty: 'medium',
    year: 2021,
    source: 'SSC CGL 2021'
  },
  {
    id: 'q6',
    examId: 'ssc_cgl_2021_t1_p1',
    text: 'The currency of Japan is?',
    options: [
      { id: 'A', text: 'Yuan' },
      { id: 'B', text: 'Won' },
      { id: 'C', text: 'Yen' },
      { id: 'D', text: 'Ringgit' }
    ],
    correctOptionId: 'C',
    topic: 'Economics',
    subTopic: 'Currency',
    difficulty: 'easy',
    year: 2021,
    source: 'SSC CGL 2021'
  },
  {
    id: 'q7',
    examId: 'ssc_cgl_2021_t1_p1',
    text: 'Which planet is known as the "Red Planet"?',
    options: [
      { id: 'A', text: 'Venus' },
      { id: 'B', text: 'Mars' },
      { id: 'C', text: 'Jupiter' },
      { id: 'D', text: 'Saturn' }
    ],
    correctOptionId: 'B',
    topic: 'Science',
    subTopic: 'Astronomy',
    difficulty: 'easy',
    year: 2021,
    source: 'SSC CGL 2021'
  },
  {
    id: 'q8',
    examId: 'ssc_cgl_2021_t1_p1',
    text: 'Who was the first woman Prime Minister of India?',
    options: [
      { id: 'A', text: 'Sarojini Naidu' },
      { id: 'B', text: 'Vijaya Lakshmi Pandit' },
      { id: 'C', text: 'Indira Gandhi' },
      { id: 'D', text: 'Sonia Gandhi' }
    ],
    correctOptionId: 'C',
    topic: 'Polity',
    subTopic: 'Political Leaders',
    difficulty: 'easy',
    year: 2021,
    source: 'SSC CGL 2021'
  },
  {
    id: 'q9',
    examId: 'ssc_cgl_2021_t1_p1',
    text: 'The "Gateway of India" is located in which city?',
    options: [
      { id: 'A', text: 'Delhi' },
      { id: 'B', text: 'Mumbai' },
      { id: 'C', text: 'Kolkata' },
      { id: 'D', text: 'Chennai' }
    ],
    correctOptionId: 'B',
    topic: 'Geography',
    subTopic: 'Indian Monuments',
    difficulty: 'easy',
    year: 2021,
    source: 'SSC CGL 2021'
  },
  {
    id: 'q10',
    examId: 'ssc_cgl_2021_t1_p1',
    text: 'Which vitamin is also known as ascorbic acid?',
    options: [
      { id: 'A', text: 'Vitamin A' },
      { id: 'B', text: 'Vitamin B12' },
      { id: 'C', text: 'Vitamin C' },
      { id: 'D', text: 'Vitamin D' }
    ],
    correctOptionId: 'C',
    topic: 'Science',
    subTopic: 'Biology',
    difficulty: 'medium',
    year: 2021,
    source: 'SSC CGL 2021'
  },

  // SSC CHSL 2022 questions
  {
    id: 'q11',
    examId: 'ssc_chsl_2022_p1',
    text: 'What is the capital of France?',
    options: [
      { id: 'A', text: 'London' },
      { id: 'B', text: 'Berlin' },
      { id: 'C', text: 'Paris' },
      { id: 'D', text: 'Madrid' }
    ],
    correctOptionId: 'C',
    topic: 'General Knowledge',
    subTopic: 'World Capitals',
    difficulty: 'easy',
    year: 2022,
    source: 'SSC CHSL 2022'
  },
  {
    id: 'q12',
    examId: 'ssc_chsl_2022_p1',
    text: 'Which is the largest ocean in the world?',
    options: [
      { id: 'A', text: 'Atlantic Ocean' },
      { id: 'B', text: 'Indian Ocean' },
      { id: 'C', text: 'Arctic Ocean' },
      { id: 'D', text: 'Pacific Ocean' }
    ],
    correctOptionId: 'D',
    topic: 'Geography',
    subTopic: 'World Geography',
    difficulty: 'easy',
    year: 2022,
    source: 'SSC CHSL 2022'
  },
  {
    id: 'q13',
    examId: 'ssc_chsl_2022_p1',
    text: 'Who painted the Mona Lisa?',
    options: [
      { id: 'A', text: 'Vincent van Gogh' },
      { id: 'B', text: 'Leonardo da Vinci' },
      { id: 'C', text: 'Pablo Picasso' },
      { id: 'D', text: 'Michelangelo' }
    ],
    correctOptionId: 'B',
    topic: 'Art & Culture',
    subTopic: 'Famous Paintings',
    difficulty: 'easy',
    year: 2022,
    source: 'SSC CHSL 2022'
  },
  {
    id: 'q14',
    examId: 'ssc_chsl_2022_p1',
    text: 'Which gas do plants absorb during photosynthesis?',
    options: [
      { id: 'A', text: 'Oxygen' },
      { id: 'B', text: 'Carbon Dioxide' },
      { id: 'C', text: 'Nitrogen' },
      { id: 'D', text: 'Hydrogen' }
    ],
    correctOptionId: 'B',
    topic: 'Science',
    subTopic: 'Biology',
    difficulty: 'easy',
    year: 2022,
    source: 'SSC CHSL 2022'
  },
  {
    id: 'q15',
    examId: 'ssc_chsl_2022_p1',
    text: 'What is the chemical symbol for gold?',
    options: [
      { id: 'A', text: 'Go' },
      { id: 'B', text: 'Gd' },
      { id: 'C', text: 'Au' },
      { id: 'D', text: 'Ag' }
    ],
    correctOptionId: 'C',
    topic: 'Science',
    subTopic: 'Chemistry',
    difficulty: 'easy',
    year: 2022,
    source: 'SSC CHSL 2022'
  }
];

async function loadWorkbook(): Promise<any> {
  if (cachedWorkbook) {
    return cachedWorkbook;
  }

  try {
    const response = await fetch('/data/ssc_papers.xlsx');
    if (!response.ok) {
      throw new Error(`Failed to load Excel file: ${response.status} ${response.statusText}`);
    }
    
    const arrayBuffer = await response.arrayBuffer();
    
    // Dynamically import xlsx to avoid type issues
    const XLSX = await import('xlsx');
    const workbook = XLSX.read(arrayBuffer, { type: 'array' });
    cachedWorkbook = workbook;
    return workbook;
  } catch (error) {
    console.log('Excel file not found, using mock data instead');
    // Return null to indicate mock data should be used
    return null;
  }
}

export async function getExamsFromExcel(): Promise<Exam[]> {
  try {
    const workbook = await loadWorkbook();
    
    if (!workbook) {
      return mockExams;
    }
    
    const examsSheet = workbook.Sheets['Exams'];
    
    if (!examsSheet) {
      throw new Error('"Exams" sheet not found in the Excel file');
    }
    
    const XLSX = await import('xlsx');
    const rows = XLSX.utils.sheet_to_json(examsSheet);
    
    return rows.map((row: any) => ({
      examId: row.exam_id || '',
      name: row.name || '',
      description: row.description || '',
      durationMinutes: Number(row.duration_minutes) || 0,
      totalQuestions: Number(row.total_questions) || 0,
      subject: row.subject || '',
    }));
  } catch (error) {
    console.error('Error reading exams from Excel, using mock data:', error);
    return mockExams;
  }
}

export async function getQuestionsForExamFromExcel(examId: string): Promise<Question[]> {
  try {
    const workbook = await loadWorkbook();
    
    if (!workbook) {
      return mockQuestions.filter(q => q.examId === examId);
    }
    
    const questionsSheet = workbook.Sheets['Questions'];
    
    if (!questionsSheet) {
      throw new Error('"Questions" sheet not found in the Excel file');
    }
    
    const XLSX = await import('xlsx');
    const rows = XLSX.utils.sheet_to_json(questionsSheet);
    const examQuestions = rows.filter((row: any) => row.exam_id === examId);
    
    return examQuestions.map((row: any) => {
      const options: Option[] = [
        { id: 'A', text: row.option_a || '' },
        { id: 'B', text: row.option_b || '' },
        { id: 'C', text: row.option_c || '' },
        { id: 'D', text: row.option_d || '' },
      ];
      
      return {
        id: row.question_id || '',
        examId: row.exam_id || '',
        text: row.question_text || '',
        options,
        correctOptionId: (row.correct_option || 'A') as OptionId,
        topic: row.topic || '',
        subTopic: row.sub_topic,
        difficulty: (row.difficulty || 'medium') as 'easy' | 'medium' | 'hard',
        year: row.year ? Number(row.year) : undefined,
        source: row.source,
      };
    });
  } catch (error) {
    console.error(`Error reading questions for exam ${examId} from Excel, using mock data:`, error);
    return mockQuestions.filter(q => q.examId === examId);
  }
}
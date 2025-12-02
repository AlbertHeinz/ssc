const XLSX = require('xlsx');

// Create sample data
const exams = [
  {
    exam_id: 'ssc_cgl_2021_t1_p1',
    name: 'SSC CGL 2021 Tier-1 Paper 1',
    description: 'Memory-based paper with 10 questions',
    duration_minutes: 10,
    total_questions: 10,
    subject: 'General Awareness'
  },
  {
    exam_id: 'ssc_chsl_2022_p1',
    name: 'SSC CHSL 2022 Paper 1 (Mock)',
    description: 'Mock based on SSC pattern',
    duration_minutes: 10,
    total_questions: 10,
    subject: 'Mixed'
  }
];

const questions = [
  // SSC CGL 2021 questions
  {
    exam_id: 'ssc_cgl_2021_t1_p1',
    question_id: 'q1',
    question_text: 'Who is known as the "Father of the Indian Constitution"?',
    option_a: 'Mahatma Gandhi',
    option_b: 'Jawaharlal Nehru',
    option_c: 'B.R. Ambedkar',
    option_d: 'Sardar Patel',
    correct_option: 'C',
    topic: 'Polity',
    sub_topic: 'Constitutional Bodies',
    difficulty: 'easy',
    year: 2021,
    source: 'SSC CGL 2021'
  },
  {
    exam_id: 'ssc_cgl_2021_t1_p1',
    question_id: 'q2',
    question_text: 'The "Doctrine of Lapse" was introduced by which Governor-General?',
    option_a: 'Lord Dalhousie',
    option_b: 'Lord Wellesley',
    option_c: 'Lord Cornwallis',
    option_d: 'Lord Canning',
    correct_option: 'A',
    topic: 'History',
    sub_topic: 'British Rule',
    difficulty: 'medium',
    year: 2021,
    source: 'SSC CGL 2021'
  },
  {
    exam_id: 'ssc_cgl_2021_t1_p1',
    question_id: 'q3',
    question_text: 'Which river is known as the "Sorrow of Bengal"?',
    option_a: 'Ganga',
    option_b: 'Brahmaputra',
    option_c: 'Damodar',
    option_d: 'Hooghly',
    correct_option: 'C',
    topic: 'Geography',
    sub_topic: 'Indian Rivers',
    difficulty: 'easy',
    year: 2021,
    source: 'SSC CGL 2021'
  },
  {
    exam_id: 'ssc_cgl_2021_t1_p1',
    question_id: 'q4',
    question_text: 'Who wrote the book "Discovery of India"?',
    option_a: 'Rabindranath Tagore',
    option_b: 'Jawaharlal Nehru',
    option_c: 'Mahatma Gandhi',
    option_d: 'Sarojini Naidu',
    correct_option: 'B',
    topic: 'History',
    sub_topic: 'Modern India',
    difficulty: 'easy',
    year: 2021,
    source: 'SSC CGL 2021'
  },
  {
    exam_id: 'ssc_cgl_2021_t1_p1',
    question_id: 'q5',
    question_text: 'Which article of the Indian Constitution deals with the right to equality?',
    option_a: 'Article 14',
    option_b: 'Article 19',
    option_c: 'Article 21',
    option_d: 'Article 32',
    correct_option: 'A',
    topic: 'Polity',
    sub_topic: 'Fundamental Rights',
    difficulty: 'medium',
    year: 2021,
    source: 'SSC CGL 2021'
  },
  {
    exam_id: 'ssc_cgl_2021_t1_p1',
    question_id: 'q6',
    question_text: 'The currency of Japan is?',
    option_a: 'Yuan',
    option_b: 'Won',
    option_c: 'Yen',
    option_d: 'Ringgit',
    correct_option: 'C',
    topic: 'Economics',
    sub_topic: 'Currency',
    difficulty: 'easy',
    year: 2021,
    source: 'SSC CGL 2021'
  },
  {
    exam_id: 'ssc_cgl_2021_t1_p1',
    question_id: 'q7',
    question_text: 'Which planet is known as the "Red Planet"?',
    option_a: 'Venus',
    option_b: 'Mars',
    option_c: 'Jupiter',
    option_d: 'Saturn',
    correct_option: 'B',
    topic: 'Science',
    sub_topic: 'Astronomy',
    difficulty: 'easy',
    year: 2021,
    source: 'SSC CGL 2021'
  },
  {
    exam_id: 'ssc_cgl_2021_t1_p1',
    question_id: 'q8',
    question_text: 'Who was the first woman Prime Minister of India?',
    option_a: 'Sarojini Naidu',
    option_b: 'Vijaya Lakshmi Pandit',
    option_c: 'Indira Gandhi',
    option_d: 'Sonia Gandhi',
    correct_option: 'C',
    topic: 'Polity',
    sub_topic: 'Political Leaders',
    difficulty: 'easy',
    year: 2021,
    source: 'SSC CGL 2021'
  },
  {
    exam_id: 'ssc_cgl_2021_t1_p1',
    question_id: 'q9',
    question_text: 'The "Gateway of India" is located in which city?',
    option_a: 'Delhi',
    option_b: 'Mumbai',
    option_c: 'Kolkata',
    option_d: 'Chennai',
    correct_option: 'B',
    topic: 'Geography',
    sub_topic: 'Indian Monuments',
    difficulty: 'easy',
    year: 2021,
    source: 'SSC CGL 2021'
  },
  {
    exam_id: 'ssc_cgl_2021_t1_p1',
    question_id: 'q10',
    question_text: 'Which vitamin is also known as ascorbic acid?',
    option_a: 'Vitamin A',
    option_b: 'Vitamin B12',
    option_c: 'Vitamin C',
    option_d: 'Vitamin D',
    correct_option: 'C',
    topic: 'Science',
    sub_topic: 'Biology',
    difficulty: 'medium',
    year: 2021,
    source: 'SSC CGL 2021'
  },

  // SSC CHSL 2022 questions
  {
    exam_id: 'ssc_chsl_2022_p1',
    question_id: 'q1',
    question_text: 'What is the capital of France?',
    option_a: 'London',
    option_b: 'Berlin',
    option_c: 'Paris',
    option_d: 'Madrid',
    correct_option: 'C',
    topic: 'General Knowledge',
    sub_topic: 'World Capitals',
    difficulty: 'easy',
    year: 2022,
    source: 'SSC CHSL 2022'
  },
  {
    exam_id: 'ssc_chsl_2022_p1',
    question_id: 'q2',
    question_text: 'Which is the largest ocean in the world?',
    option_a: 'Atlantic Ocean',
    option_b: 'Indian Ocean',
    option_c: 'Arctic Ocean',
    option_d: 'Pacific Ocean',
    correct_option: 'D',
    topic: 'Geography',
    sub_topic: 'World Geography',
    difficulty: 'easy',
    year: 2022,
    source: 'SSC CHSL 2022'
  },
  {
    exam_id: 'ssc_chsl_2022_p1',
    question_id: 'q3',
    question_text: 'Who painted the Mona Lisa?',
    option_a: 'Vincent van Gogh',
    option_b: 'Leonardo da Vinci',
    option_c: 'Pablo Picasso',
    option_d: 'Michelangelo',
    correct_option: 'B',
    topic: 'Art & Culture',
    sub_topic: 'Famous Paintings',
    difficulty: 'easy',
    year: 2022,
    source: 'SSC CHSL 2022'
  },
  {
    exam_id: 'ssc_chsl_2022_p1',
    question_id: 'q4',
    question_text: 'Which gas do plants absorb during photosynthesis?',
    option_a: 'Oxygen',
    option_b: 'Carbon Dioxide',
    option_c: 'Nitrogen',
    option_d: 'Hydrogen',
    correct_option: 'B',
    topic: 'Science',
    sub_topic: 'Biology',
    difficulty: 'easy',
    year: 2022,
    source: 'SSC CHSL 2022'
  },
  {
    exam_id: 'ssc_chsl_2022_p1',
    question_id: 'q5',
    question_text: 'What is the chemical symbol for gold?',
    option_a: 'Go',
    option_b: 'Gd',
    option_c: 'Au',
    option_d: 'Ag',
    correct_option: 'C',
    topic: 'Science',
    sub_topic: 'Chemistry',
    difficulty: 'easy',
    year: 2022,
    source: 'SSC CHSL 2022'
  }
];

// Create workbook
const workbook = XLSX.utils.book_new();

// Create worksheets
const examsSheet = XLSX.utils.json_to_sheet(exams);
const questionsSheet = XLSX.utils.json_to_sheet(questions);

// Add sheets to workbook
XLSX.utils.book_append_sheet(workbook, examsSheet, 'Exams');
XLSX.utils.book_append_sheet(workbook, questionsSheet, 'Questions');

// Write to file
XLSX.writeFile(workbook, 'public/data/ssc_papers.xlsx');

console.log('Excel file created successfully at public/data/ssc_papers.xlsx');
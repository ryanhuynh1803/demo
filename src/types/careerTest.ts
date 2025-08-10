export interface Option {
  text: string;
  value: string | number;
  description?: string;
  imageUrl?: string;
}

export type QuestionType = 'single-choice' | 'multi-select' | 'likert';

export type QuestionSection = 'mbti' | 'eq' | 'cognitive' | 'holland';

export interface Question {
  id: string;
  section: QuestionSection;
  type: QuestionType;
  questionText: string;
  options: Option[];
  group: string; // Ví dụ: 'EI', 'SN' cho MBTI; 'selfAware' cho EQ; 'logic' cho Cognitive
  // Dành cho câu hỏi có đáp án đúng và độ khó
  correctAnswer?: string | number;
  difficulty?: 'easy' | 'medium' | 'hard';
  // Dành cho câu hỏi EQ với điểm số tùy chỉnh cho mỗi phương án
  scoring?: { [key: string]: number };
}

export interface TestData {
  questions: Question[];
}
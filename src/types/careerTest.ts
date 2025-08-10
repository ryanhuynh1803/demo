export interface Option {
  text: string; // Dùng cho nhãn của nút
  value: string | number; // Giá trị được lưu lại
  description?: string; // Mô tả đầy đủ, dùng cho tooltip hoặc kết quả
  imageUrl?: string; // URL hình ảnh cho các lựa chọn bằng hình ảnh
}

export type QuestionType = 'single-choice' | 'multi-select' | 'likert';

export interface Question {
  id: string;
  section: 'mbti' | 'eq' | 'holland' | 'values' | 'misc';
  type: QuestionType;
  questionText: string;
  imageUrl?: string; // URL hình ảnh đi kèm câu hỏi
  options: Option[];
  maxSelections?: number; // Số lựa chọn tối đa cho multi-select
  group?: string; // Dùng để nhóm các câu hỏi (ví dụ: EI, SN trong MBTI)
}

export interface TestData {
  questions: Question[];
}
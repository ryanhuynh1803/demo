export interface MBTIOption {
  text: string;
  value: 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';
}

export interface MBTIQuestion {
  group: 'EI' | 'SN' | 'TF' | 'JP';
  question: string;
  options: MBTIOption[];
}

export interface EQOption {
  text: string;
  score: number;
}

export interface EQQuestion {
  group: 'selfAware' | 'selfRegulation' | 'motivation' | 'empathy' | 'socialSkills';
  question: string;
  options: EQOption[];
}

export interface HollandQuestion {
  group: 'R' | 'I' | 'A' | 'S' | 'E' | 'C';
  question: string;
}

export interface Value {
  id: string;
  text: string;
}

export interface TestData {
  mbti: MBTIQuestion[];
  eq: EQQuestion[];
  holland: HollandQuestion[];
  values: Value[];
}
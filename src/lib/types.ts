export interface Student {
  id: string;
  name: string;
  class: string;
  school: string;
  photoUrl?: string;
  coins?: number;
  currentStreak?: number;
  lastTestDate?: string; // YYYY-MM-DD
  rank?: number;
}

export interface TestResult {
  id?: string;
  testId?: string;
  testName: string;
  subject: string;
  class: string;
  score: number;
  total: number;
  percentage: number;
  date: number;
  studentId?: string;
  timeTaken?: number;
  difficulty?: 'Easy' | 'Medium' | 'Hard';
}

export interface LocalizedText {
  English: string;
  Urdu: string;
  Marathi: string;
}

export type Explanation = LocalizedText;

export interface Question {
  question: LocalizedText;
  options: LocalizedText[];
  correctAnswer: string; // This should be one of the English options for comparison
  explanation: Explanation;
}

export interface AppTest {
  id: string;
  title: string;
  subject: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  questions: Question[];
  chapterId: string;
}

export interface ClassTests {
  class: string;
  tests: AppTest[];
}

export interface Chapter {
  id: string;
  name: string;
  hasSubChapters?: boolean;
}

export interface ModalVerb {
    id: string;
    name: string;
    explanation: Explanation;
}

export interface CausativeVerb {
    id: string;
    name: string;
    explanation: Explanation;
}

export interface Subject {
    id: string;
    name: string;
    icon: string;
    chapters?: Chapter[];
}

export interface ClassSubjects {
    class: string;
    subjects: Subject[];
}

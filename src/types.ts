export interface Topic {
  id: string;
  name: string;
  description: string;
  readContent?: string;
  videoUrl?: string;
  animationId?: string; // queue, stack, bubblesort, linkedlist, memory
}

export interface Module {
  number: number;
  title: string;
  topics: Topic[];
}

export interface PYQ {
  question: string;
  year: string;
  marks: number;
  frequency: number; // 1 to 5 stars
  moduleNumber: number;
  solution?: string;
}

export interface LabExperiment {
  id: number;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  estimatedTime: string;
  objectives: string[];
  requirements: string[];
  flowchart?: string;
  code: string;
  language: string;
  visualExplanation: string;
  vivaQuestions: { question: string; answer: string }[];
  marksDistribution: { item: string; marks: number }[];
  commonErrors: string[];
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  credits: number;
  difficulty: "Easy" | "Medium" | "Hard" | "Very Hard";
  completionRate: number;
  modules: Module[];
  labs?: LabExperiment[];
  pyqs?: PYQ[];
}

export interface Semester {
  number: number;
  title: string;
  credits: number;
  difficulty: string;
  completionRate: number;
  subjects: Subject[];
}

export interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface StudyPlanItem {
  day: number;
  subject: string;
  module: string;
  tasks: string[];
  hours: number;
}

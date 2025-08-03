
import type { ReactNode } from 'react';

export interface MathProblem {
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface SubTopic {
  id: string;
  name: string;
  description: string;
}

export interface Category {
  id: string;
  name: string;
  icon: ReactNode;
  subTopics: SubTopic[];
}

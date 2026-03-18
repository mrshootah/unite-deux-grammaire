export type ExerciseType = 'multiple-choice' | 'fill-in-the-blank' | 'dropdown';

export interface Exercise {
  id: string;
  question: string;
  options?: string[];
  correctAnswer: string;
  type: ExerciseType;
  hint?: string;
}

export interface Unit {
  id: string;
  title: string;
  description: string;
  grammar: {
    title: string;
    content: string;
    examples: { fr: string; de: string }[];
  }[];
  exercises: Exercise[];
}

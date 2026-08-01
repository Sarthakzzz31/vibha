export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export const quizData: QuizQuestion[] = [
  {
    id: 1,
    question: "Where did we have our very first date?",
    options: ["Cozy Coffee Shop", "Romantic Restaurant", "Park Stroll", "Movie Theater"],
    correctAnswer: 0,
    explanation: "You ordered a cappuccino and smiled nervous butterflies into my heart!",
  },
  {
    id: 2,
    question: "What is my absolute favorite thing about your smile?",
    options: ["The way your eyes crinkle", "The cute dimple", "How it instantly warms my day", "All of the above!"],
    correctAnswer: 3,
    explanation: "Every single detail of your smile makes my heart melt!",
  },
];

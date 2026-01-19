export type GradeLevel = 'Class 6' | 'Class 7' | 'Class 8' | 'Class 9' | 'Class 10' | 'Class 11' | 'Class 12';

export type Subject =
    | 'Physics'
    | 'Chemistry'
    | 'Mathematics'
    | 'English'
    | 'Computer Science'
    | 'General Knowledge'
    | 'IQ / Logical Reasoning'
    | 'Islamiyat';

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface Question {
    id: string;
    text: string;
    options: string[];
    correctAnswer: number; // Index 0-3
    subject: Subject;
    difficulty: Difficulty;
    grade: GradeLevel;
}

export interface QuizConfig {
    userName: string;
    grade: GradeLevel;
    subject: Subject;
    difficulty: Difficulty;
}

export interface QuizState {
    config: QuizConfig | null;
    questions: Question[];
    currentQuestionIndex: number;
    answers: Record<string, number>; // questionId -> selectedOptionIndex
    isQuizActive: boolean;
    isQuizCompleted: boolean;
    score: number;
    timeRemaining: number; // in seconds

    // Actions
    startQuiz: (config: QuizConfig, questions: Question[]) => void;
    submitAnswer: (questionId: string, answerIndex: number) => void;
    nextQuestion: () => void;
    prevQuestion: () => void;
    jumpToQuestion: (index: number) => void;
    completeQuiz: () => void;
    tickTimer: () => void;
    resetQuiz: () => void;
}

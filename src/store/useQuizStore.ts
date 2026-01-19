import { create } from 'zustand';
import type { QuizState, QuizConfig, Question } from '../types';

export const useQuizStore = create<QuizState>((set, get) => ({
    config: null,
    questions: [],
    currentQuestionIndex: 0,
    answers: {},
    isQuizActive: false,
    isQuizCompleted: false,
    score: 0,
    timeRemaining: 0,

    startQuiz: (config: QuizConfig, questions: Question[]) => {
        set({
            config,
            questions,
            currentQuestionIndex: 0,
            answers: {},
            isQuizActive: true,
            isQuizCompleted: false,
            score: 0,
            timeRemaining: 45 * 60, // 45 minutes default? Or based on 200 Qs? 200 Qs might need more. Let's say 120 mins.
        });
    },

    submitAnswer: (questionId: string, answerIndex: number) => {
        set((state) => ({
            answers: { ...state.answers, [questionId]: answerIndex },
        }));
    },

    nextQuestion: () => {
        set((state) => {
            const nextIndex = state.currentQuestionIndex + 1;
            if (nextIndex >= state.questions.length) return state;
            return { currentQuestionIndex: nextIndex };
        });
    },

    prevQuestion: () => {
        set((state) => {
            const prevIndex = state.currentQuestionIndex - 1;
            if (prevIndex < 0) return state;
            return { currentQuestionIndex: prevIndex };
        });
    },

    jumpToQuestion: (index: number) => {
        set((state) => {
            if (index < 0 || index >= state.questions.length) return state;
            return { currentQuestionIndex: index };
        });
    },

    completeQuiz: () => {
        const state = get();
        let correctCount = 0;
        state.questions.forEach((q) => {
            if (state.answers[q.id] === q.correctAnswer) {
                correctCount++;
            }
        });

        set({
            isQuizActive: false,
            isQuizCompleted: true,
            score: correctCount,
        });
    },

    tickTimer: () => {
        set((state) => {
            if (!state.isQuizActive || state.isQuizCompleted) return state;
            const newTime = state.timeRemaining - 1;
            if (newTime <= 0) {
                get().completeQuiz();
                return { timeRemaining: 0 };
            }
            return { timeRemaining: newTime };
        });
    },

    resetQuiz: () => {
        set({
            config: null,
            questions: [],
            currentQuestionIndex: 0,
            answers: {},
            isQuizActive: false,
            isQuizCompleted: false,
            score: 0,
            timeRemaining: 0,
        });
    },
}));

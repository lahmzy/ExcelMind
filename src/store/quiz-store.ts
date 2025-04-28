import {create} from "zustand";
import { persist,createJSONStorage } from "zustand/middleware";
import { questionsWithSolutions } from "@/components/student/portal/assignment/assignmentData";



// Answer shape
interface QuizAnswer {
  questionId: number;
  option: string;
}

// Result shape from server
export interface QuizResult {
  questionId: number;
  selected: string;
  correct: string;
}

// Store interface without showSolution
interface QuizState {
  // persisted answers
  answers: QuizAnswer[];
  
  // persisted results
  results: QuizResult[];

  // actions
  setAnswer: (questionId: number, option: string) => void;
  setResults: (results: QuizResult[]) => void;
  resetQuiz: () => void;
}

// Create store with persistence
export const useQuizStore = create<QuizState>()(
  persist(
    (set) => ({
      answers: [],
      results: [
        { questionId: 1, selected: "a", correct: "a" },
        { questionId: 2, selected: "a", correct: "a" },
        { questionId: 3, selected: "a", correct: "c" },
      ],

      setAnswer: (questionId, option) =>
        set((state) => {
          const exists = state.answers.find(a => a.questionId === questionId);
          const updated = exists
            ? state.answers.map(a =>
                a.questionId === questionId ? { ...a, option } : a
              )
            : [...state.answers, { questionId, option }];
          return { answers: updated };
        }),

      setResults: (results) => set({ results }),

      resetQuiz: () => set({ answers: [], results: [] }),
    }),
    {
      name: "quiz-storage", // localStorage key
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ answers: state.answers, results: state.results }),
    }
  )
);

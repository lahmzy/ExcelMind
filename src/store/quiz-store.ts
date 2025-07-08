import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

// Supported question types
export type QuestionType = "MULTIPLE_CHOICE" | "SHORT_ANSWER" | "FILE_UPLOAD" | "file";

export interface AssignmentResult {
  progress: number;
  score: number;
  totalQuestions: number;
  type: string;
  maxScore: number;
  scorePercentage: number;
  answeredQuestions: number;
}

export interface QuizSubmissionEntry {
  questionId: string;
  questionType: QuestionType;
  // only one of these will be set depending on questionType
  answerId?: string; // for MCQ
  answerText?: string; // for essay
  answerFileUrl?: string; // for file upload
}

// Result shape from server (graded)
export interface QuizResult {
  questionId: string;
  selected: string;
  correct: string;
}

interface QuizState {
  // persisted submission entries
  submissions: QuizSubmissionEntry[];

  // persisted results
  results: QuizResult[];

  // actions
  upsertSubmission: (entry: QuizSubmissionEntry) => void;
  setResults: (results: QuizResult[]) => void;
  resetQuiz: () => void;

  assignmentResult: AssignmentResult | null;
  setAssignmentResult: (r: AssignmentResult | null) => void;
  clearAssignmentResult: () => void;
}

export const useQuizStore = create<QuizState>()(
  persist(
    (set) => ({
      submissions: [],
      results: [],

      upsertSubmission: (entry) =>
        set((state) => {
          const exists = state.submissions.find((e) => e.questionId === entry.questionId);
          const updatedSubs = exists
            ? state.submissions.map((e) => (e.questionId === entry.questionId ? { ...e, ...entry } : e))
            : [...state.submissions, entry];
          return { submissions: updatedSubs };
        }),

      setResults: (results) => set({ results }),

      resetQuiz: () => set({ submissions: [], results: [] }),

      assignmentResult: null,
      setAssignmentResult: (r) => set({ assignmentResult: r }),
      clearAssignmentResult: () => set({ assignmentResult: null }),
    }),
    {
      name: "quiz-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ submissions: state.submissions, results: state.results }),
    },
  ),
);

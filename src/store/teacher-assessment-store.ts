import { create } from "zustand";

type AssessmentActionType = "Review" | "Grade" | "";

interface AssessmentActionState {
  assessmentAction: AssessmentActionType;
  assessmentId: string;
  submissionId: string;
  setAssessmentAction: (action: AssessmentActionType, submissionId: string) => void;
  setAssessmentId: (assessmentId: string) => void;
  clearAssessmentAction: () => void;
}

export const useAssessmentActionStore = create<AssessmentActionState>((set) => ({
  assessmentAction: "",
  assessmentId: "",
  submissionId: "",
  setAssessmentAction: (action, submissionId) => set({ assessmentAction: action, submissionId }),
  setAssessmentId: (assessmentId) => set({ assessmentId }),
  clearAssessmentAction: () => set({ assessmentAction: "", assessmentId: "", submissionId: "" }),
}));

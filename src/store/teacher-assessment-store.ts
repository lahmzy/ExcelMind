import { create } from "zustand";

type AssessmentActionType = "Review" | "Grade" | "";

interface AssessmentActionState {
  assessmentAction: AssessmentActionType;
  assessmentId: string;
  setAssessmentAction: (action: AssessmentActionType, assessmentId: string) => void;
  clearAssessmentAction: () => void;
}

export const useAssessmentActionStore = create<AssessmentActionState>((set) => ({
  assessmentAction: "",
  assessmentId: "",
  setAssessmentAction: (action, assessmentId) =>
    set({ assessmentAction: action, assessmentId }),
  clearAssessmentAction: () =>
    set({ assessmentAction: "", assessmentId: "" }),
}));

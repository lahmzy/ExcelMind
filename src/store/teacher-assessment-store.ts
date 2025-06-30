import { create } from "zustand";

type AssessmentActionType = "Review" | "Grade" | "";

interface AssessmentActionState {
  assessmentAction: AssessmentActionType;
  assessmentId: string;
  submissionId: string;
  activeAssessmentTab: string;
  setAssessmentAction: (action: AssessmentActionType, submissionId: string) => void;
  setAssessmentId: (assessmentId: string) => void;
  setActiveAssessmentTab: (tab: string) => void;
  clearAssessmentAction: () => void;
}

export const useAssessmentActionStore = create<AssessmentActionState>((set) => ({
  assessmentAction: "",
  assessmentId: "",
  submissionId: "",
  activeAssessmentTab: "assignments", // default value
  setAssessmentAction: (action, submissionId) => set({ assessmentAction: action, submissionId }),
  setAssessmentId: (assessmentId) => set({ assessmentId }),
  setActiveAssessmentTab: (tab) => set({ activeAssessmentTab: tab }),
  clearAssessmentAction: () =>
    set({ assessmentAction: "", assessmentId: "", submissionId: "", activeAssessmentTab: "assignments" }),
}));

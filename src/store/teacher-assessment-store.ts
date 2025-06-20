import { create } from "zustand";
import { persist } from "zustand/middleware";

type AssessmentActionType = "Review" | "Grade" | "";

interface AssessmentActionState {
  assessmentAction: AssessmentActionType;
  assessmentId: string;
  setAssessmentAction: (action: AssessmentActionType, assessmentId: string) => void;
  clearAssessmentAction: () => void;
}

export const useAssessmentActionStore = create<AssessmentActionState>()(
  persist(
    (set) => ({
      assessmentAction: "",
      assessmentId: "",
      setAssessmentAction: (action, assessmentId) =>
        set({ assessmentAction: action, assessmentId }),
      clearAssessmentAction: () =>
        set({ assessmentAction: "", assessmentId: "" }),
    }),
    {
      name: "teacher-assessment-action-store", // unique name in storage
    }
  )
);
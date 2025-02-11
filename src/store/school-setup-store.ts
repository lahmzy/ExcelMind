import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SchoolSetupState {
  isStudentComplete: boolean;
  isTeacherComplete: boolean;
  step: number;
  completedSteps: number[];
  setIsTeacherComplete: (val: boolean) => void;
  setIsStudentComplete: (val: boolean) => void;
  updateStep: (step: number) => void;
  updateCompletedSteps: (val: number) => void;
}

const useSchoolSetupStore = create<SchoolSetupState>()(
  persist(
    (set) => ({
      isStudentComplete: false,
      isTeacherComplete: false,
      step: 2,
      completedSteps: [],
      setIsTeacherComplete: (val) => set((state) => ({ ...state, isTeacherComplete: val })),
      setIsStudentComplete: (val) => set((state) => ({ ...state, isStudentComplete: val })),
      updateStep: (step) => set({ step }),
      updateCompletedSteps: (val) => set((state) => ({ ...state, completedSteps: [...state.completedSteps, val] })),
    }),
    { name: "admin-school-setup" },
  ),
);

export default useSchoolSetupStore;

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SchoolSetupState {
  isStudentComplete: boolean;
  isTeacherComplete: boolean;
  step: number;
  setIsTeacherComplete: (val: boolean) => void;
  setIsStudentComplete: (val: boolean) => void;
  goToStep: (step: number) => void;
}

const useSchoolSetupStore = create<SchoolSetupState>()(
  persist(
    (set) => ({
      isStudentComplete: false,
      isTeacherComplete: false,
      step: 2,
      setIsTeacherComplete: (val) => set((state) => ({ ...state, isTeacherComplete: val })),
      setIsStudentComplete: (val) => set((state) => ({ ...state, isStudentComplete: val })),
      goToStep: (step) => set({ step }),
    }),
    { name: "admin-school-setup" },
  ),
);

export default useSchoolSetupStore;

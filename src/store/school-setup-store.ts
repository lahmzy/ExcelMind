import { create } from "zustand";

interface SchoolSetupState {
  step: number;
  updateStep: (step: number) => void;
}

const useSchoolSetupStore = create<SchoolSetupState>((set) => ({
  step: 2,
  updateStep: (step) => set({ step }),
}));

export default useSchoolSetupStore;

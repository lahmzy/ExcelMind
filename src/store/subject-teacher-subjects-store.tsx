import { create } from "zustand";

interface StoreData {
  selectedSubjectClassId: string;
  setSelectedSubjectClassId: (val: string) => void;
}

export const useSubjectTeacherSubjectsStore = create<StoreData>()((set) => ({
  selectedSubjectClassId: "",
  setSelectedSubjectClassId: (val) => set({ selectedSubjectClassId: val }),
}));

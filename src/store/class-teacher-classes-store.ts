import { create } from "zustand";

interface StoreData {
  data: { classArmName: string; classArmId: string }[];
  setData: (data: StoreData["data"]) => void;
  currentClassId: string | null;
  setCurrentClassId: (data: string) => void;
}

export const useClassTeacherClassesStore = create<StoreData>()((set) => ({
  data: [],
  setData: (val) => set({ data: val }),
  currentClassId: null,
  setCurrentClassId: (val) => set({ currentClassId: val }),
}));

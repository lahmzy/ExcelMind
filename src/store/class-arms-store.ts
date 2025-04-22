import { create } from "zustand";

interface Data {
  armTitle: string;
  armId: string;
  classId: string;
  className: string;
}

interface StoreData {
  data: Data[];
}

interface Action {
  setData: (data: Data[]) => void;
}

type Store = StoreData & Action;

export const useSchoolClasses = create<Store>()((set) => ({
  data: [],
  setData: (data) => set({ data }),
}));

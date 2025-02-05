import { create } from "zustand";

type StoreData = {
  step: number;
  selector: "manual" | "upload" | null;
  students: CreateStudent[];
};

type StoreAction = {
  setStep: (step: number) => void;
  decrementStep: () => void;
  setStudents: (data: CreateStudent[]) => void;
  clearStudents: () => void;
  setSelector: (selector: StoreData["selector"]) => void;
};

type Store = StoreData & StoreAction;

const useAdminCreateUserStore = create<Store>()((set) => ({
  step: 1,
  students: [],
  selector: null,
  setSelector: (selector: "manual" | "upload" | null) => set((state) => ({ ...state, selector })),
  setStep: (step) => set((state) => ({ ...state, step })),
  decrementStep: () => set((state) => ({ ...state, step: state.step - 1 })),
  setStudents: (data) => set((state) => ({ ...state, students: data })),
  clearStudents: () => set((state) => ({ ...state, students: [] })),
}));

export default useAdminCreateUserStore;

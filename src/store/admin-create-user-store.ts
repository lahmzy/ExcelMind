import { create } from "zustand";

type Student = {
  fullName: string;
  email: string;
  class: string;
  admissionNumber: string;
  parentContact: string;
};

type StoreData = {
  step: number;
  selector: "manual" | "upload" | null;
  data: Student[];
};

type StoreAction = {
  setStep: (step: number) => void;
  setData: (data: Student[]) => void;
  clearData: () => void;
  setSelector: (selector: StoreData["selector"]) => void;
};

type Store = StoreData & StoreAction;

const useAdminCreateUserStore = create<Store>()((set) => ({
  step: 1,
  data: [],
  selector: null,
  setSelector: (selector: "manual" | "upload" | null) => set((state) => ({ ...state, selector })),
  setStep: (step) => set((state) => ({ ...state, step })),
  setData: (data) => set((state) => ({ ...state, data })),
  clearData: () => set((state) => ({ ...state, data: [] })),
}));

export default useAdminCreateUserStore;

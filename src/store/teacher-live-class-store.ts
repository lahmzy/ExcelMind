import { create } from "zustand";

interface StoreData {
  isLiveClass: boolean;
  selectedAction: string;
}

interface StoreAction {
  setIsLiveClass: (isLiveClass: boolean) => void;
  setSelectedAction: (action: string) => void;
}

export const useLiveClassStore = create<StoreData & StoreAction>()((set) => ({
  isLiveClass: false,
  selectedAction: "live-class",
  setIsLiveClass: (isLiveClass) => set({ isLiveClass }),
  setSelectedAction: (action) => set({ selectedAction: action }),
}));

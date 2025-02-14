import { create } from "zustand";

type TimetableData = {
  selectedLevel: "JSS" | "SSS";
  selectedClass: string;
  arm: "Gold" | "Silver" | "Bronze";
  term:string
};

type TimetableActions = {
  setSelectedLevel: (level: "JSS" | "SSS") => void;
  setSelectedClass: (className: "JSS 1"|"JSS 2" |"JSS 3" | "SSS 1" | "SSS 2"| "SSS 3") => void;
  setArm: (arm: "Gold" | "Silver" | "Bronze") => void;
  resetTimetable: () => void;
  setTerm:(currentTerm: string) => void
};

type TimetableStore = TimetableData & TimetableActions;

const useTimetableStore = create<TimetableStore>()((set) => ({
  selectedLevel: "JSS",
  selectedClass: "JSS 1",
  arm: "Gold",
  term:"2025/2026 - Term 1",

  setSelectedLevel: (level) => set((state) => ({ ...state, selectedLevel: level })),
  setSelectedClass: (className) => set((state) => ({ ...state, selectedClass: className })),
  setArm: (arm) => set((state) => ({ ...state, arm })),
  setTerm: (currentTerm) => set((state) => ({ ...state, term: currentTerm })),
  resetTimetable: () => set((state) => ({ ...state, selectedLevel: "JSS", selectedClass: "JSS 1", arm: "Gold" })),
}));

export default useTimetableStore;

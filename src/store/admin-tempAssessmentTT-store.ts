import { ResponseData } from "@/hooks/graphql/queries/admin/academics/timetable/useAssessmentTimetable";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface StoreData {
  schoolDays: string[];
  data: ResponseData[] | null;
}

interface StoreAction {
  setDays: (days: string[]) => void;
  setData: (data: ResponseData[]) => void;
}

type StoreType = StoreData & StoreAction;

export const useTempAssessmentTimetableStore = create<StoreType>()(
  persist(
    (set, get) => ({
      data: null,
      schoolDays: [],
      setDays: (data) => set({ schoolDays: data }),
      setData: (data) => set({ data }),
    }),
    {
      name: "tempAssessmentTimetable",
    },
  ),
);

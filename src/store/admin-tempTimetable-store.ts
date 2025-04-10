import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface Teacher {
  admissionNumber: string | null;
  assignedClasses: string | null;
  avatarUrl: string | null;
  classArm: string | null;
  classLevel: string | null;
  classTeacherFor: string | null;
  country: string | null;
  id: string;
  firstName: string;
  fullName: string;
  isHRComplete: boolean;
  lastName: string;
  phoneNumber: string | null;
  state: string | null;
  subjects: string | null;
  timeZone: string | null;
}

interface SubjectTeacher {
  admissionNumber: string;
  avatarUrl: string;
  country: string;
  firstName: string;
  fullName: string;
  isHRComplete: boolean;
  id: string;
  lastName: string;
  phoneNumber: string | null;
  state: string | null;
  timeZone: string | null;
}

export interface Period {
  day: {
    day: string;
    id: string;
  };
  endTime: string;
  id: string;
  isFreePeriod: boolean;
  startTime: string;
  subject: {
    applicableClasses: {
      classArmName: string | null;
      className: string;
    }[];
    code: string | null;
    description: string | null;
    id: string;
    isCompulsory: boolean;
    passMark: number | null;
    subjectName: string;
    teachers: SubjectTeacher[];
  };
  subjectId: string;
  teacher: Teacher | null;
}

interface Day {
  day: string;
  id: string;
  periods: Period[];
}

interface Timetable {
  id: string;
  status: string;
  days: Day[];
}
interface StoreData {
  schoolDays: string[];
  data: { armId: string; data: Timetable | null }[] | null;
}

interface StoreAction {
  setDays: (days: string[]) => void;
  setData: (data: { armId: string; data: Timetable }) => void;
}

type StoreType = StoreData & StoreAction;

export const useTempTimetableStore = create<StoreType>()(
  persist(
    (set, get) => ({
      data: null,
      schoolDays: [],
      setDays: (data) => set({ schoolDays: data }),
      setData: (data) =>
        set((state) => {
          const currentList = state.data ? [...state.data] : [];
          const itemExist = currentList.findIndex((item) => item.armId === data.armId);
          if (itemExist === -1) {
            currentList.push(data);
          } else {
            currentList[itemExist] = data;
          }
          return { data: currentList };
        }),
    }),
    {
      name: "tempTimetable",
    },
  ),
);

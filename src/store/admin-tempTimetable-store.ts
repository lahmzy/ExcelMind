import { strict } from "node:assert";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface ITeacher {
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

export interface SubjectTeacher {
  fullName: string;
  id: string;
  admissionNumber: string;
  avatarUrl: string;
  country: string;
  firstName: string;
  isHRComplete: boolean;
  lastName: string;
  phoneNumber: string | null;
  state: string | null;
  timeZone: string | null;
}

export interface ISubject {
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
}

export interface IPeriod {
  day: {
    day: string;
    id: string;
  };
  virtualClassroom?: {
    chatroomUUID: string;
    description: string;
    id: string;
    isActive: boolean;
    isRecurring: boolean;
    name: string;
    recurringDay: string;
    recurringEndTime: string;
    recurringStartTime: string;
    roomUUID: string;
    whiteboardRoomUUID: string;
  };
  conflictMeta?: {
    alternativeDay: string;
    alternativePeriodId: string;
    alternativeTime: string;
    conflictingPeriods: {
      endTime: string;
      id: string;
      startTime: string;
      subjectId: string;
      teacherId: string;
    }[];
    reasonForUnavailability: string;
    rejected: boolean;
    rejectionReason: string;
  } | null;
  endTime: string;
  id: string;
  isFreePeriod: boolean;
  startTime: string;
  subject: ISubject;
  subjectId: string;
  teacher: ITeacher | null;
}

export interface ITimetableDay {
  day: string;
  id: string;
  periods: IPeriod[];
}

interface Timetable {
  id: string;
  status: string;
  days: ITimetableDay[];
}
interface StoreData {
  schoolDays: string[];
  data: { armId: string; data: Timetable | null }[] | null;
  timetableIds: string[];
  loading: boolean;
}

interface StoreAction {
  setDays: (days: string[]) => void;
  setData: (data: { armId: string; data: Timetable }) => void;
  updateTimetableIds: (val: string) => void;
  replaceTimetableIds: (val: string[]) => void;
  clearAll: VoidFunction;
  setLoading: (val: boolean) => void;
  // submitForm: (fn: VoidFunction) => void;
}

type StoreType = StoreData & StoreAction;

export const useTempTimetableStore = create<StoreType>()(
  persist(
    (set) => ({
      data: null,
      timetableIds: [],
      schoolDays: [],
      loading: false,
      setLoading: (val) => set({ loading: val }),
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
      updateTimetableIds: (val) =>
        set((state) => {
          const timetableIds = state.timetableIds || [];
          const alreadyExist = timetableIds.includes(val);
          if (!alreadyExist) {
            return { timetableIds: [...timetableIds, val] };
          }
          return state;
        }),
      replaceTimetableIds: (val) => set({ timetableIds: val }),
      clearAll: () =>
        set({
          timetableIds: [],
          data: null,
          schoolDays: [],
        }),
    }),
    {
      name: "tempTimetable",
    },
  ),
);

// stores/useAttendanceStore.ts
import { create } from "zustand";

type Category = "TEACHER" | "OTHER";

export interface StaffRecord {
  staffId: string;
  checkInTime: string;
  category: Category;
}

interface AttendanceState {
  records: StaffRecord[];
  setRecords: (newRecords: StaffRecord[]) => void;
  updateRecordTime: (staffId: string, newTime: string) => void;
  resetRecords: () => void;
}

export const useManualStaffRecord= create<AttendanceState>((set) => ({
  records: [],
  setRecords: (newRecords) => set({ records: newRecords }),
  updateRecordTime: (staffId, newTime) =>
    set((state) => ({
      records: state.records.map((record) =>
        record.staffId === staffId
          ? { ...record, checkInTime: newTime }
          : record
      ),
    })),
  resetRecords: () => set({ records: [] }),
}));

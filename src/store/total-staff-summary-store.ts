import {create}from "zustand";


export interface AttendanceCountSummary {
  attendanceRate: number;
  total: number;
  totalAbsent: number;
  totalLate: number;
  totalPresent: number;
}


interface TotalStaffSummaryState {
  summary: AttendanceCountSummary;
  setSummary: (data: AttendanceCountSummary) => void;
  resetSummary: () => void;
}


const initialSummary: AttendanceCountSummary = {
  attendanceRate: 0,
  total: 0,
  totalAbsent: 0,
  totalLate: 0,
  totalPresent: 0,
};


export const useTotalStaffSummary = create<TotalStaffSummaryState>((set) => ({
  summary: initialSummary,
  setSummary: (data: AttendanceCountSummary) => set({ summary: data }),
  resetSummary: () => set({ summary: initialSummary }),
}));



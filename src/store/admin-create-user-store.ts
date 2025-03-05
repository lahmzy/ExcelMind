import { create } from "zustand";

type StoreData = {
  // step: number;
  showStudentModal: boolean;
  showConfirmStudentModal: boolean;
  showTeacherModal: boolean;
  showConfirmTeacherModal: boolean;
  selector: "manual" | "upload" | null;
  students: CreateStudent[];
  teachers: CreateTeacher[];
  studentStep: number;
  teacherStep: number;
};

type StoreAction = {
  // setStep: (step: number) => void;
  // decrementStep: () => void;
  setStudents: (data: CreateStudent[]) => void;
  clearStudents: () => void;
  setTeachers: (data: CreateTeacher[]) => void;
  clearTeachers: () => void;
  setSelector: (selector: StoreData["selector"]) => void;
  setShowStudentModal: (val: boolean) => void;
  setShowConfirmStudentModal: (val: boolean) => void;
  setShowTeacherModal: (val: boolean) => void;
  setShowConfirmTeacherModal: (val: boolean) => void;
  clearAll: () => void;
  setTeacherStep: (step: number) => void;
  decrementTeacherStep: () => void;
  setStudentStep: (step: number) => void;
  decrementStudentStep: () => void;
};

type Store = StoreData & StoreAction;

const useAdminCreateUserStore = create<Store>()((set) => ({
  // step: 1,
  // setStep: (step) => set((state) => ({ ...state, step })),
  // decrementStep: () => set((state) => ({ ...state, step: state.step - 1 })),

  showStudentModal: false,
  setShowStudentModal: (val) => set((state) => ({ ...state, showStudentModal: val })),
  showConfirmStudentModal: false,
  setShowConfirmStudentModal: (val) => set((state) => ({ ...state, showConfirmStudentModal: val })),

  showTeacherModal: false,
  setShowTeacherModal: (val) => set((state) => ({ ...state, showTeacherModal: val })),
  showConfirmTeacherModal: false,
  setShowConfirmTeacherModal: (val) => set((state) => ({ ...state, showConfirmTeacherModal: val })),

  selector: null,
  setSelector: (selector: "manual" | "upload" | null) => set((state) => ({ ...state, selector })),

  studentStep: 1,
  setStudentStep: (step) => set((state) => ({ ...state, studentStep: step })),
  decrementStudentStep: () => set((state) => ({ ...state, studentStep: state.studentStep - 1 })),
  students: [],
  setStudents: (data) => set((state) => ({ ...state, students: data })),
  clearStudents: () => set((state) => ({ ...state, students: [] })),

  teacherStep: 1,
  setTeacherStep: (step) => set((state) => ({ ...state, teacherStep: step })),
  decrementTeacherStep: () => set((state) => ({ ...state, teacherStep: state.teacherStep - 1 })),
  teachers: [],
  setTeachers: (data) => set((state) => ({ ...state, teachers: data })),
  clearTeachers: () => set((state) => ({ ...state, teachers: [] })),

  clearAll: () => set((state) => ({ ...state, teachers: [], students: [], teacherStep: 1, studentStep: 1 })),
}));

export default useAdminCreateUserStore;

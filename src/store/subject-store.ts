import { create } from 'zustand';

interface Subject {
  id: string;
  subjectName: string;
}

interface SubjectStore {
  subject: Subject | null;
  setSubject: (subject: Subject) => void;
  clearSubject: () => void;
}

const useSubjectStore = create<SubjectStore>((set) => ({
  subject: null,
  setSubject: (subject) => set({ subject }),
  clearSubject: () => set({ subject: null }),
}));

export default useSubjectStore;

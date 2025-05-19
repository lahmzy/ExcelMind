export interface GradeCard {
  id: string;
  grade: string;
  students: number;
  pendingTasks: number;
  classScore: number;
  overallScore: number;
};

export const gradeCards: GradeCard[] = [
  {
    id: '1A',
    grade: 'Grade 1A',
    students: 30,
    pendingTasks: 6,
    classScore: 6,
    overallScore: 10,
  },
  {
    id: '2C',
    grade: 'Grade 2C',
    students: 30,
    pendingTasks: 6,
    classScore: 9,
    overallScore: 10,
  },
  {
    id: '2A',
    grade: 'Grade 2A',
    students: 30,
    pendingTasks: 6,
    classScore: 8,
    overallScore: 10,
  },
];

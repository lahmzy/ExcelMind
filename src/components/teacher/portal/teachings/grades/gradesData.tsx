import { StaticImageData } from "next/image";
import { AssessmentType } from "@/types/assessment";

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


type TableContent = {
  id: string;
  studentName: string;
  assignmentAverage: number;
  testAverage: number;
  quizAverage: number;
  examScores: number;
  avatarUrl: string | StaticImageData;
  admissionNumber: string;
  overallScore: number;
  overallGrade: string;
  remark: string;
  status: string;
};

export const studentGradeData: TableContent[] = [
  {
    id: '1018874471',
    studentName: 'Jacob Jones',
    assignmentAverage: 95,
    testAverage: 90,
    quizAverage: 88,
    examScores: 92,
    avatarUrl: '',
    admissionNumber: 'NSS/2019/0018',
    overallScore: 98,
    overallGrade: 'A+',
    remark: 'Great Work',
    status: 'Excellent',
  },
  {
    id: '1018873028',
    studentName: 'Arlene McCoy',
    assignmentAverage: 95,
    testAverage: 90,
    quizAverage: 88,
    examScores: 92,
    avatarUrl: '',
    admissionNumber: 'NSS/2019/0098',
    overallScore: 98,
    overallGrade: 'A+',
    remark: 'Good effort',
    status: 'Excellent',
  },
  {
    id: '1018874853',
    studentName: 'Ronald Richards',
    assignmentAverage: 90,
    testAverage: 90,
    quizAverage: 88,
    examScores: 92,
    avatarUrl: '',
    admissionNumber: 'NSS/2019/0109',
    overallScore: 98,
    overallGrade: 'A+',
    remark: 'Well done',
    status: 'Excellent',
  },
  {
    id: '1018873510',
    studentName: 'Kathryn Murphy',
    assignmentAverage: 70,
    testAverage: 50,
    quizAverage: 55,
    examScores: 51,
    avatarUrl: '',
    admissionNumber: 'NSS/2019/0108',
    overallScore: 54,
    overallGrade: 'C',
    remark: 'Well done',
    status: 'Average',
  },
  {
    id: '1018873781',
    studentName: 'Floyd Miles',
    assignmentAverage: 20,
    testAverage: 15,
    quizAverage: 35,
    examScores: 17,
    avatarUrl: '',
    admissionNumber: 'NSS/2019/0106',
    overallScore: 28,
    overallGrade: 'F',
    remark: 'Needs improvement',
    status: 'Poor',
  },
];


export const manualBasedAssignments = [
  {
    title: "Matrix - Assignment",
    dueDate: "08 Nov, 2025",
    dueTime: "11:59 PM",
    score: 99,
    totalScore: 100
  },
  {
    title: "Matrix - Assignment",
    dueDate: "08 Nov, 2025",
    dueTime: "11:59 PM",
    score: 99,
    totalScore: 100
  },
  {
    title: "Matrix - Assignment",
    dueDate: "08 Nov, 2025",
    dueTime: "11:59 PM",
    score: 99,
    totalScore: 100
  }
];

export const assessmentTypeOptions = [
  { value: AssessmentType.CA, label: "Continuous Assessment" },
  { value: AssessmentType.EXAM, label: "Exam" },
  { value: AssessmentType.TEST, label: "Test" },
  { value: AssessmentType.ASSIGNMENT, label: "Assignment" },
  { value: AssessmentType.QUIZ, label: "Quiz" },
  { value: AssessmentType.OTHER, label: "Other" },
];



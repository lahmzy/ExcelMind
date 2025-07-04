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
  avatarUrl: string | StaticImageData; // Can be a URL string or a StaticImageData object
  admissionNumber: string;
  overallScore: number;
  overallGrade: string;
  remark: string;
  status: string;
};

export const studentGradeData: TableContent[] = [
  {
    id: '1018874471', // Example ID, can be generated
    studentName: 'Jacob Jones',
    assignmentAverage: 98,
    testAverage: 88, // Assuming the "Test Avg (%)" column
    quizAverage: 92,
    examScores: 92, // Assuming "Exam Score"
    avatarUrl: '', // Placeholder avatar URL
    admissionNumber: 'ADM1018874471', // Example admission number
    overallScore: 93,
    overallGrade: 'A+',
    remark: 'Great Work',
    status: 'Excellent',
  },
  {
    id: '1018873028', // Example ID
    studentName: 'Arlene McCoy',
    assignmentAverage: 93,
    testAverage: 92, // Assuming the "Test Avg (%)" column
    quizAverage: 88,
    examScores: 92, // Assuming "Exam Score"
    avatarUrl: '', // Placeholder avatar URL
    admissionNumber: 'ADM1018873028', // Example admission number
    overallScore: 91, // The image shows 91%
    overallGrade: 'A+',
    remark: 'Good effort',
    status: 'Excellent',
  },
  {
    id: '1018874853', // Example ID
    studentName: 'Ronald Richards',
    assignmentAverage: 92,
    testAverage: 88, 
    quizAverage: 95,
    examScores: 93, // Assuming "Exam Score"
    avatarUrl: '', // Placeholder avatar URL
    admissionNumber: 'ADM1018874853',
    overallScore: 93,
    overallGrade: 'A+',
    remark: 'Welcome',
    status: 'Excellent',
  },
  {
    id: '1018873510', // Example ID
    studentName: 'Kathryn Murphy',
    assignmentAverage: 70,
    testAverage: 55, // Assuming the "Test Avg (%)" column
    quizAverage: 50,
    examScores: 51, // Assuming "Exam Score"
    avatarUrl: '', // Placeholder avatar URL
    admissionNumber: 'ADM1018873510', // Example admission number
    overallScore: 54,
    overallGrade: 'C',
    remark: 'Welcome',
    status: 'Average',
  },
  {
    id: '1018873781', // Example ID
    studentName: 'Floyd Miles',
    assignmentAverage: 70,
    testAverage: 77, 
    quizAverage: 55,
    examScores: 77, 
    avatarUrl: '', 
    admissionNumber: 'ADM1018873781', 
    overallScore: 73,
    overallGrade: 'C',
    remark: 'Needs Improvement',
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



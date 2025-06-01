import { AssessmentResultSummary } from "@/hooks/graphql/queries/teacher/useTeacherGetStudentResult";
import { AssessmentResultClassVerdict,AssessmentResultStats } from "@/hooks/graphql/queries/teacher/useTeacherGetStudentResult";
import { AssessmentEntry,AssessmentSubjectResult } from "@/hooks/graphql/queries/teacher/useTeacherGetStudentResult";
import { ClassResultItem } from "@/hooks/graphql/queries/admin/result-management/useAdminGetClassResults";
import { ClassPerformanceSummary } from "@/hooks/graphql/queries/admin/result-management/useAdminGetClassResultDetail";
import { StudentClassResult } from "@/hooks/graphql/queries/admin/result-management/useAdminGetClassResultDetail";
import type { PerformanceSummary, GradeBand } from "@/hooks/graphql/queries/admin/result-management/useAdminGetStudentResultDetail";

export const mockAssessmentResultSummary: AssessmentResultSummary = {
    classVerdict: AssessmentResultClassVerdict.CONDITIONAL_PASS,
    compulsorySubjectsPassed: 2,
    totalCompulsorySubjects: 3,
    grade: "C+",
    overallPercentage: 65
  };

  export const mockAssessmentResultStats: AssessmentResultStats = {
    // any realistic numbers here
    totalMarksObtainable: 400,
    totalMarksObtained: 278,
    totalSubjectsTaken: 8,
    totalTermResultSoFar: 2,
  };

  export const mockAttendanceSummary = {
    noOfTimeAbsent: 10,
    noOfTimePresent: 60,
    noOfTimeSchoolOpened:86
  }


  export interface TableData {
    subject: string;
    CA: string;
    exam: string;
    total: string;
    grade: string;
    classPosition: string;
    remark: string;
    classAverage: string;
    subjectId:string
  }
  
  
  function toOrdinal(pos: number): string {
    const mod100 = pos % 100;
    if (mod100 >= 11 && mod100 <= 13) return pos + "th";
    switch (pos % 10) {
      case 1: return pos + "st";
      case 2: return pos + "nd";
      case 3: return pos + "rd";
      default: return pos + "th";
    }
  }
  
  
  export function transformSubjectResults(
    subjects: AssessmentSubjectResult[]
  ): TableData[] {
    return subjects.map((subj) => {
      
      const caEntry = subj.assessments.find((e) => e.type === "CA");
      const examEntry = subj.assessments.find((e) => e.type === "Exam");
  
      const caScore = caEntry ? caEntry.score : 0;
      const examScore = examEntry ? examEntry.score : 0;
  
      return {
        subjectId:subj.subjectId,
        subject: subj.subjectName,
        CA: String(caScore),
        exam: String(examScore),
        total: String(subj.subjectTotalScore),
        grade: subj.grade,
        classPosition: subj.subjectClassPosition != null
          ? toOrdinal(subj.subjectClassPosition)
          : "NA",
        remark: subj.remarks,
        classAverage: subj.subjectClassAverage != null
          ? String(subj.subjectClassAverage)
          : "NA",
      };
    });
  }


  export const mockAssessmentSubjectResults: AssessmentSubjectResult[] = [
    {
      subjectId: "eng",
      subjectName: "English Language",
      grade: "A",
      remarks: "Excellent",
      subjectTotalPossibleScore: 70,
      subjectTotalScore: 70,
      subjectClassAverage: 69.6,
      subjectClassPosition: 1,
      assessments: [
        { type: "CA", possibleTotalScore: 20, score: 20 },
        { type: "Exam", possibleTotalScore: 50, score: 50 },
      ],
    },
    {
      subjectId: "math",
      subjectName: "Mathematics",
      grade: "A",
      remarks: "Excellent",
      subjectTotalPossibleScore: 90,
      subjectTotalScore: 90,
      subjectClassAverage: 69.6,
      subjectClassPosition: 1,
      assessments: [
        { type: "CA", possibleTotalScore: 30, score: 30 },
        { type: "Exam", possibleTotalScore: 60, score: 60 },
      ],
    },
    {
      subjectId: "eco",
      subjectName: "Economics",
      grade: "A",
      remarks: "Good",
      subjectTotalPossibleScore: 85,
      subjectTotalScore: 85,
      subjectClassAverage: 69.6,
      subjectClassPosition: 4,
      assessments: [
        { type: "CA", possibleTotalScore: 40, score: 40 },
        { type: "Exam", possibleTotalScore: 45, score: 45 },
      ],
    },
    {
      subjectId: "geo",
      subjectName: "Geography",
      grade: "A",
      remarks: "Excellent",
      subjectTotalPossibleScore: 85,
      subjectTotalScore: 85,
      subjectClassAverage: 69.6,
      subjectClassPosition: 2,
      assessments: [
        { type: "CA", possibleTotalScore: 40, score: 40 },
        { type: "Exam", possibleTotalScore: 45, score: 45 },
      ],
    },
    {
      subjectId: "phy",
      subjectName: "Physics",
      grade: "F",
      remarks: "Fail",
      subjectTotalPossibleScore: 35,
      subjectTotalScore: 35,
      subjectClassAverage: 69.6,
      subjectClassPosition: 36,
      assessments: [
        { type: "CA", possibleTotalScore: 10, score: 10 },
        { type: "Exam", possibleTotalScore: 25, score: 25 },
      ],
    },
    {
      subjectId: "acc",
      subjectName: "Accounting",
      grade: "A",
      remarks: "Excellent",
      subjectTotalPossibleScore: 40,
      subjectTotalScore: 40,
      subjectClassAverage: 69.6,
      subjectClassPosition: 1,
      assessments: [
        { type: "CA", possibleTotalScore: 10, score: 10 },
        { type: "Exam", possibleTotalScore: 30, score: 30 },
      ],
    },
  ];


export const entries = [
  { studentId: "123", studentName: "Amaka Okafor", overallScore: 40,  position: 1 },
  { studentId: "124", studentName: "Tunde Adebayo", overallScore: 90,  position: 2 },
  { studentId: "125", studentName: "Fatima Mohammed", overallScore: 80, position: 3 },
];

// src/mocks/mockSubjectResults.ts

import { SubjectResult } from "@/hooks/graphql/queries/admin/result-management/useAdminGetStudentResultDetail";

export const mockSubjectResults: SubjectResult[] = [
  {
    subject:       "English Language",
    ca:            20,
    exam:          50,
    total:         70,
    grade:         "A",
    classPosition: "1st",
    remark:        "Excellent",
    additionalScores: {
      classAverage: 69.6,
    },
    teacherComment: "Great work—keep it up!",
  },
  {
    subject:       "Mathematics",
    ca:            30,
    exam:          60,
    total:         90,
    grade:         "A",
    classPosition: "1st",
    remark:        "Excellent",
    additionalScores: {
      classAverage: 85.0,
    },
    teacherComment: "Outstanding problem-solving skills.",
  },
  {
    subject:       "Economics",
    ca:            40,
    exam:          45,
    total:         85,
    grade:         "A",
    classPosition: "4th",
    remark:        "Good",
    additionalScores: {
      classAverage: 78.2,
    },
    teacherComment: "Solid understanding of theories.",
  },
  {
    subject:       "Geography",
    ca:            40,
    exam:          45,
    total:         85,
    grade:         "A",
    classPosition: "2nd",
    remark:        "Excellent",
    additionalScores: {
      classAverage: 80.3,
    },
    teacherComment: "Very detailed map interpretations.",
  },
  {
    subject:       "Physics",
    ca:            10,
    exam:          25,
    total:         35,
    grade:         "F",
    classPosition: "36th",
    remark:        "Fail",
    additionalScores: {
      classAverage: 55.4,
    },
    teacherComment: "Needs more practice on core concepts.",
  },
  {
    subject:           "Accounting",
    ca:                10,
    exam:              30,
    total:             40,
    grade:             "B",
    classPosition:     "5th",
    remark:            "Good",
    additionalScores:  { classAverage: 72.5 },
    teacherComment:    "Good effort, but watch your journal entries.",
  },
];



export const mockStudentClassResult: StudentClassResult[] = [
  {
    student: {
      id: "stu-001",
      fullName: "Alice Johnson",
      avatarUrl: "",
    },
    classPosition: 1,
    grade: "A+",
    overallScore: 95,
    remark: "Excellent",
    subjectScores: [
      { subject: "Mathematics",    caScore: 9, examScore: 21, totalScore: 30, maxScore: 30 },
      { subject: "English Language",caScore: 8, examScore: 22, totalScore: 30, maxScore: 30 },
      { subject: "Biology",        caScore: 10, examScore: 20, totalScore: 30, maxScore: 30 },
      { subject: "Chemistry",      caScore: 7, examScore: 23, totalScore: 30, maxScore: 30 },
    ],
  },
  {
    student: {
      id: "stu-002",
      fullName: "Brian Smith",
      avatarUrl: "",
    },
    classPosition: 2,
    grade: "A",
    overallScore: 88,
    remark: "Very Good",
    subjectScores: [
      { subject: "Mathematics",    caScore: 8, examScore: 20, totalScore: 28, maxScore: 30 },
      { subject: "English Language",caScore: 9, examScore: 19, totalScore: 28, maxScore: 30 },
      { subject: "Biology",        caScore: 7, examScore: 21, totalScore: 28, maxScore: 30 },
      { subject: "Chemistry",      caScore: 8, examScore: 20, totalScore: 28, maxScore: 30 },
    ],
  },
  {
    student: {
      id: "stu-003",
      fullName: "Chinwe Okoro",
      avatarUrl: "",
    },
    classPosition: 3,
    grade: "B+",
    overallScore: 80,
    remark: "Good",
    subjectScores: [
      { subject: "Mathematics",    caScore: 7, examScore: 18, totalScore: 25, maxScore: 30 },
      { subject: "English Language",caScore: 8, examScore: 17, totalScore: 25, maxScore: 30 },
      { subject: "Biology",        caScore: 6, examScore: 19, totalScore: 25, maxScore: 30 },
      { subject: "Chemistry",      caScore: 6, examScore: 19, totalScore: 25, maxScore: 30 },
    ],
  },
];

 
export const leaderBoardmockData = [
  {
    id: "stu-1",
    classPosition: 1,
    overallScore: 92,
    student: {
      id: "stu-1",
      admissionNumber: "ADM001",
      avatarUrl: "",
      email: "alice@example.com",
      firstName: "Alice",
      lastName: "Johnson",
    },
    totalSubjectsTaken: 8,
  },
  {
    id: "stu-2",
    classPosition: 2,
    overallScore: 88,
    student: {
      id: "stu-2",
      admissionNumber: "ADM002",
      avatarUrl: "",
      email: "bob@example.com",
      firstName: "Bob",
      lastName: "Smith",
    },
    totalSubjectsTaken: 8,
  },
  {
    id: "stu-3",
    classPosition: 3,
    overallScore: 85,
    student: {
      id: "stu-3",
      admissionNumber: "ADM003",
      avatarUrl: "",
      email: "carol@example.com",
      firstName: "Carol",
      lastName: "Davis",
    },
    totalSubjectsTaken: 8,
  },
];

export const mockGradeArray: string[] = [
  ...Array(18).fill("Grade A"),
  ...Array(14).fill("Grade B"),
  ...Array(4).fill("Grade C"),
  ...Array(3).fill("Grade D"),
  ...Array(7).fill("Grade F"),
];


export const mockStudentResultPerformanceSummary: PerformanceSummary = {
  gradeBands: [
    { grade: "Grade A", count: 120, percentage: "70-100" },
    { grade: "Grade B", count:  98, percentage: "60-69" },
    { grade: "Grade C", count: 75, percentage: "50-59" },
    { grade: "Grade D", count: 40, percentage: "46-50"},
    { grade: "Grade E", count: 20, percentage: "40-45" },
    { grade: "Grade F", count: 5,  percentage: "0-39" },
  ] as GradeBand[],
};

// export const mockPerformanceSummary: ClassPerformanceSummary = {
//   averageScore: 72,                // overall class average
//   gradeBands: [
//     {
//       label: "Excellent",
//       count:  8,                   // 8 students
//       range:  "70-100%",
//       subjectCount: 15,            // they each took 15 subjects
//     },
//     {
//       label: "Very Good",          // a custom band your backend might send
//       count: 5,
//       range: "60-69%",
//       subjectCount: 15,
//     },
//     {
//       label: "Good",
//       count: 3,
//       range: "50-59%",
//       subjectCount: 15,
//     },
//     {
//       label: "Average",
//       count: 2,
//       range: "40-49%",
//       subjectCount: 15,
//     },
//     {
//       label: "Poor",
//       count: 1,
//       range: "0-39%",
//       subjectCount: 15,
//     },
//   ],
// };

export const mockPerformanceSummary: ClassPerformanceSummary = {
  averageScore: 72,                // overall class average
  gradeBands: [
    {
      label: "Excellent",
      count:  8,                   // 8 students
      range:  "70-100%",
      subjectCount: 15,            // they each took 15 subjects
    },
    {
      label: "Very Good",          // a custom band your backend might send
      count: 5,
      range: "60-69%",
      subjectCount: 15,
    },
    {
      label: "Good",
      count: 3,
      range: "50-59%",
      subjectCount: 15,
    },
    {
      label: "Average",
      count: 2,
      range: "40-49%",
      subjectCount: 15,
    },
    {
      label: "Poor",
      count: 1,
      range: "0-39%",
      subjectCount: 15,
    },
  ],
};



export const mockClassResultItems: ClassResultItem[] = [
  {
    id: "1",
    className: "JSS1-GOLD",
    classTeacher: {
      id: "t1",
      fullName: "Janet Doe",
      avatarUrl: "",
    },
    lastUpdated: "2025-05-25T10:15:00Z",
    resultStatus: "APPROVED",
    totalStudents: 30,
  },
  {
    id: "2",
    className: "JSS1-SILVER",
    classTeacher: {
      id: "t2",
      fullName: "Jacob Smith",
      avatarUrl: "",
    },
    lastUpdated: "2025-05-24T14:45:00Z",
    resultStatus: "PENDING_REVIEW",
    totalStudents: 28,
  },
  {
    id: "3",
    className: "JSS1-BRONZE",
    classTeacher: {
      id: "t3",
      fullName: "Aisha Bello",
      avatarUrl: "",
    },
    lastUpdated: "2025-05-23T09:30:00Z",
    resultStatus: "NO_SUBMISSION",
    totalStudents: 32,
  },
  {
    id: "4",
    className: "JSS1-DIAMOND",
    classTeacher: {
      id: "t4",
      fullName: "John Okoro",
      // no avatarUrl → will fall back to default
    },
    lastUpdated: "2025-05-22T16:00:00Z",
    resultStatus: "AWAITING_FEEDBACK",
    totalStudents: 29,
  },
  {
    id: "5",
    className: "JSS2-GOLD",
    classTeacher: {
      id: "t5",
      fullName: "Mary Johnson",
      avatarUrl: "",
    },
    lastUpdated: "2025-05-21T11:20:00Z",
    resultStatus: "PENDING_REVIEW",
    totalStudents: 31,
  },
];



// 2. Create a new file: src/utils/generatePDF.js
import jsPDF, { jsPDF as JsPDFType } from 'jspdf';
import html2canvas from 'html2canvas';

interface StudentResultHeader{
    name: string,
    studentId: string,
    className: string,
    session: string
  };

export const generateStudentResultPDF = async (studentInfo:StudentResultHeader,termLabel:string) => {
  try {
    // Get the entire result content section
    const resultElement = document.getElementById('student-result-container');
    if (!resultElement) {
      console.error('Result container not found');
      return;
    }
    
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    
    // Add school header
    pdf.setFontSize(16);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Xavier Mutant School', pageWidth / 2, 15, { align: 'center' });
    
    pdf.setFontSize(14);
    pdf.text(`Result Sheet - ${termLabel}`, pageWidth / 2, 25, { align: 'center' });
    
    // Add student info
    pdf.setFontSize(12);
    pdf.setFont('helvetica', 'normal');
    pdf.text(`Student: ${studentInfo?.name || 'N/A'}`, 15, 40);
    pdf.text(`ID: ${studentInfo?.studentId || 'N/A'}`, 15, 47);
    pdf.text(`Class: ${studentInfo?.className || 'N/A'}`, 15, 54);
    pdf.text(`Session: ${studentInfo?.session || '2024/2025'}`, 15, 61);
    
    // Convert result container to canvas
    const canvas = await html2canvas(resultElement, {
      scale: 2, // Higher scale for better quality
      useCORS: true,
      logging: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
   
    });

    
    // Handle large content by splitting into multiple pages if necessary
    const contentHeight = canvas.height;
    const contentWidth = canvas.width;
    const imgData = canvas.toDataURL('image/png');


   console.log('Canvas height:', canvas.height);
   console.log('Canvas width:', canvas.width);

   
    
    // Calculate scaling
    const ratio = contentWidth / contentHeight;
    const pdfContentWidth = pageWidth - 30; // margins
    const scaledHeight = pdfContentWidth / ratio;
    
    // If content is too tall for one page, split it
    const maxContentHeight = pageHeight - 65; // Leave space for header
    
    // Always render with chunked canvas logic
const chunkHeight = Math.floor((pageHeight - 65) * (canvas.height / scaledHeight));
let renderedHeight = 0;
let pageNumber = 1;

while (renderedHeight < canvas.height) {
  const pageCanvas = document.createElement('canvas');
  pageCanvas.width = canvas.width;
  pageCanvas.height = Math.min(chunkHeight, canvas.height - renderedHeight);

  const pageCtx = pageCanvas.getContext('2d');
  if (pageCtx) {
    pageCtx.drawImage(
      canvas,
      0,
      renderedHeight,
      canvas.width,
      pageCanvas.height,
      0,
      0,
      canvas.width,
      pageCanvas.height
    );

    const pageData = pageCanvas.toDataURL('image/png');

    if (pageNumber > 1) {
      pdf.addPage();
    }

    const chunkHeightScaled = (pageCanvas.height * pdfContentWidth) / canvas.width;
    
    const xOffset = (pdf.internal.pageSize.getWidth() - pdfContentWidth) / 2;

pdf.addImage(
  pageData,
  'PNG',
  xOffset,
  65,
  pdfContentWidth,
  chunkHeightScaled,
  undefined,
  'FAST'
);
  }

  renderedHeight += chunkHeight;
  pageNumber++;
}

    
    // Add footer with date and page numbers
    const totalPages = (pdf.internal as any).getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      pdf.setPage(i);
      pdf.setFontSize(10);
      pdf.setTextColor(100);
      pdf.text(
        `Page ${i} of ${totalPages}`,
        pageWidth - 20,
        pageHeight - 10
      );
      pdf.text(
        `Generated on: ${new Date().toLocaleDateString()}`,
        15,
        pageHeight - 10
      );
    }
    
    // Save PDF with student name and date
    const fileName = `${studentInfo?.name || 'Student'}_Result_${termLabel.replace(/\s/g, '_')}.pdf`;
    pdf.save(fileName);
    
    return true;
  } catch (error) {
    console.error('PDF generation failed:', error);
    return false;
  }
};
  
  
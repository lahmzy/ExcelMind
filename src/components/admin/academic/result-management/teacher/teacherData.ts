import { AssessmentResultSummary } from "@/hooks/graphql/queries/teacher/useTeacherGetStudentResult";
import { AssessmentResultClassVerdict,AssessmentResultStats } from "@/hooks/graphql/queries/teacher/useTeacherGetStudentResult";
import { AssessmentEntry,AssessmentSubjectResult } from "@/hooks/graphql/queries/teacher/useTeacherGetStudentResult";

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
  
  
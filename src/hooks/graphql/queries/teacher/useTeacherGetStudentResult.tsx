import { gql, useQuery } from "@apollo/client";

export interface AssessmentEntry {
  possibleTotalScore: number;
  score: number;
  type: string;
}

export interface AssessmentSubjectResult {
  firstTermScore?: number;
  grade: string;
  remarks: string;
  secondTermScore?: number;
  subjectClassAverage?: number;
  subjectClassPosition?: number;
  subjectId: string;
  subjectName: string;
  subjectTotalPossibleScore: number;
  subjectTotalScore: number;
  thirdTermScore?: number;
  totalAverage?: number;
  assessments: AssessmentEntry[];
}

export interface StudentUserType {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  admissionNumber?: string;
  avatarUrl?: string;
}

export enum AssessmentResultStatus {
  APPROVED = "APPROVED",
  NOT_SUBMITTED = "NOT_SUBMITTED",
  PENDING = "PENDING",
  REJECTED = "REJECTED",
}

export interface ClassLevelResult {
  id: string;
  classPosition: number;
  overallScore: number;
  resultSummary?: AssessmentResultSummary;
  status: AssessmentResultStatus;
  student: StudentUserType;
  totalSubjectsTaken?: number;
}

export enum AssessmentResultClassVerdict {
  CONDITIONAL_PASS = "CONDITIONAL_PASS",
  FAIL = "FAIL",
  PASS = "PASS",
}

export interface AssessmentResultSummary {
  classVerdict: AssessmentResultClassVerdict;
  compulsorySubjectsPassed: number;
  grade: string;
  totalCompulsorySubjects: number;
  overallPercentage: number;
}

export interface AssessmentResultStats {
  totalMarksObtainable: number;
  totalMarksObtained: number;
  totalSubjectsTaken: number;
  totalTermResultSoFar: number;
}

export interface AssessmentResultAttendanceSummary {
  noOfTimeAbsent: number;
  noOfTimePresent: number;
  noOfTimeSchoolOpened: number;
}

export interface PerformanceSummary {
  gradeBands: GradeBand[];
}


export interface GradeBand {
  count: number;
  grade: string;
  percentage: string;
}

interface HistoricalTermResult {
  termId: string;
  termName: string;
  totalScore: number;
}

interface StudentResult {
  id: string;
  age?: number; // optional, since it wasn't marked with "!" in the schema
  attendanceSummary: AssessmentResultAttendanceSummary;
  behavioralAttributes?: Record<string, string | number>;
  classLeaderboard?: ClassLevelResult[]; // optional array
  performanceChart?:PerformanceSummary
  classLevelName?: string;
  classPosition: number;
  club?: string;
  dateOfBirth?: string;
  gender?: string;
  heightWeight?: string;
  historicalResults?: HistoricalTermResult[];
  house?: string;
  overallScore: number;
  practicalAbilities?: Record<string, string | number>;
  resultStats: AssessmentResultStats;
  resultSummary: AssessmentResultSummary;
  sessionName?: string;
  status: AssessmentResultStatus;
  student: StudentUserType;
  subjectResults: AssessmentSubjectResult[];
  totalStudentsInClass?: number;
  adminRemarks: string;
  adminSignatureUrl: string;
  teacherRemarks: string;
  teacherSignatureUrl: string;
}

interface TeacherGetStudentResult {
  data: StudentResult;
  message: string;
  status: string;
}

interface TeacherGetStudentResultResponse {
  teacher_getStudentResult: TeacherGetStudentResult;
}

const TEACHER_GET_STUDENT_RESULT = gql`
  query Teacher_getStudentResult(
    $classLevelId: String!
    $studentId: String!
    $termId: String!
    $options: StudentResultOptionsInput
  ) {
    teacher_getStudentResult(classLevelId: $classLevelId, studentId: $studentId, termId: $termId, options: $options) {
      status
      message
      data {
        adminSignatureUrl
        adminRemarks
        teacherRemarks
        teacherSignatureUrl
        age
        gender
        club
        dateOfBirth
        house
        id
        overallScore
        practicalAbilities
        totalStudentsInClass
        student {
          admissionNumber
          avatarUrl
          email
          firstName
          id
          lastName
        }
        heightWeight
        sessionName
        performanceChart {
        gradeBands {
          count
          grade
          percentage
        }
      }
        status
        subjectResults {
          firstTermScore
          grade
          remarks
          secondTermScore
          subjectClassAverage
          subjectClassPosition
          subjectId
          subjectName
          subjectTotalScore
          thirdTermScore
          totalAverage
          subjectTotalPossibleScore
          assessments {
            possibleTotalScore
            score
            type
          }
        }
        resultSummary {
          compulsorySubjectsPassed
          grade
          remarks
          totalCompulsorySubjects
          classVerdict
        }
        resultStats {
          totalMarksObtainable
          totalMarksObtained
          totalSubjectsTaken
          totalTermResultSoFar
        }
        classPosition
        classLevelName
        behavioralAttributes
        attendanceSummary {
          noOfTimeAbsent
          noOfTimePresent
          noOfTimeSchoolOpened
        }
        classLeaderboard {
          classPosition
          id
          overallScore
          resultSummary {
            classVerdict
            compulsorySubjectsPassed
            grade
            remarks
            totalCompulsorySubjects
          }
          status
          totalSubjectsTaken
          student {
            admissionNumber
            avatarUrl
            email
            firstName
            id
            lastName
          }
        }
        historicalResults {
          termId
          termName
          totalScore
        }
      }
    }
  }
`;

interface StudentResultOptionsInput {
  expandAttributes?: boolean;
  includeHistory?: boolean;
  includeLeaderboard?: boolean;
  leaderboardLimit?: number;
  metricsOnly?: boolean;
}

interface Options {
  classLevelId: string;
  termId: string;
  studentId: string;
  options?: StudentResultOptionsInput;
}

const useTeacherGetStudentResult = ({ classLevelId, termId, studentId, options }: Options) => {
  const { data, loading, error, refetch } = useQuery<TeacherGetStudentResultResponse>(TEACHER_GET_STUDENT_RESULT, {
    variables: {
      classLevelId,
      termId,
      studentId,
    },
    skip: !classLevelId || !termId || !studentId,
  });

  return {
    loading,
    refetch,
    error,
    data: data?.teacher_getStudentResult?.data,
    message: data?.teacher_getStudentResult.message,
    status: data?.teacher_getStudentResult.status,
  };
};

export default useTeacherGetStudentResult;

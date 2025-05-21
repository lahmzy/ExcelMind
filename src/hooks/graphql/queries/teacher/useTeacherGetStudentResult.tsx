import { gql, useQuery } from "@apollo/client";

export interface AssessmentEntry {
  possibleTotalScore: number;
  score: number;
  type: string;
}

export interface AssessmentSubjectResult {
  subjectId: string;
  subjectName: string;
  grade: string;
  remarks: string;
  subjectTotalPossibleScore: number;
  subjectTotalScore: number;
  subjectClassAverage?: number;
  subjectClassPosition?: number;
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

enum AssessmentResultStatus {
  APPROVED = "APPROVED",
  NOT_SUBMITTED = "NOT_SUBMITTED",
  PENDING = "PENDING",
  REJECTED = "REJECTED",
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
  totalCompulsorySubjects: number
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

interface StudentResult {
  id: string;
  attendanceSummary: AssessmentResultAttendanceSummary;
  behavioralAttributes: Record<string, string>; // or a more specific type if known
  classPosition: number;
  overallScore: number;
  practicalAbilities: Record<string, string>; // or a more specific type if known
  resultStats: AssessmentResultStats;
  resultSummary: AssessmentResultSummary;
  status: AssessmentResultStatus;
  student: StudentUserType;
  subjectResults: AssessmentSubjectResult[];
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
  query Teacher_getStudentResult($classLevelId: String!, $studentId: String!, $termId: String!) {
    teacher_getStudentResult(classLevelId: $classLevelId, studentId: $studentId, termId: $termId) {
      message
      status
      data {
        attendanceSummary {
          noOfTimePresent
          noOfTimeAbsent
          noOfTimeSchoolOpened
        }
        behavioralAttributes
        classPosition
        id
        overallScore
        practicalAbilities
        resultStats {
          totalMarksObtainable
          totalMarksObtained
          totalSubjectsTaken
          totalTermResultSoFar
        }
        resultSummary {
          compulsorySubjectsPassed
          grade
          totalCompulsorySubjects
          classVerdict
        }
        status
        student {
          lastName
          id
          firstName
          email
          avatarUrl
          admissionNumber
        }
        subjectResults {
          grade
          remarks
          subjectClassAverage
          subjectClassPosition
          subjectId
          subjectName
          subjectTotalPossibleScore
          subjectTotalScore
          assessments {
            possibleTotalScore
            score
            type
          }
        }
      }
    }
  }
`;

interface Options {
  classLevelId: string;
  termId: string;
  studentId: string;
}

const useTeacherGetStudentResult = ({ classLevelId, termId, studentId }: Options) => {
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
    data: data?.teacher_getStudentResult?.data ,
    message: data?.teacher_getStudentResult.message,
    status: data?.teacher_getStudentResult.status,
  };
};

export default useTeacherGetStudentResult;

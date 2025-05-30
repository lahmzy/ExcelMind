import { gql,useQuery } from "@apollo/client";

export interface PerformanceSummary {
  gradeBands: GradeBand[];
}


export interface GradeBand {
  count: number;
  grade: string;
  percentage: number;
}

interface Rating {
  trait: string;
  rating: number;
}

export interface RatingIndices {
  affective: Rating[];
  psychomotor: Rating[];
}


export interface CumulativeResultStats {
  averageScore: number;
  grade: string;
  totalMarksObtainable: number;
  totalMarksObtained: number;
  verdict: string;
}

export interface ProfileInfo {
  id: string;
  fullName: string;
  admissionNumber?: string;
  avatarUrl?: string;
  classLevel?: string;
  dateOfBirth?: string;
  gender?: string;
  session?: string;
}

export interface SubjectResult {
  subject: string;
  grade: string;
  total: number;
  ca?: number;
  exam?: number;
  quiz?: number;
  assignment?: number;
  additionalScores?: Record<string,string|number>;
  classPosition?: string;
  remark?: string;
  teacherComment?: string;
}

export type AssessmentResultStatus =
  | "APPROVED"
  | "AWAITING_FEEDBACK"
  | "NOT_SUBMITTED"
  | "PENDING"
  | "REJECTED";


export interface ResultSummary {
  grade: string;
  overallScore: number;
  position?: number;
  status: AssessmentResultStatus;
  totalStudents?: number;
  totalSubjects: number;
}

interface TeacherRemark {
  teacherName?: string;
  date?: string;
  remark?: string;
  signature?: string;
}

export interface StudentResultDetailsResponse {
  adminRemark: AdminRemark;
  attendance: AttendanceStatistics;
  leaderboard: LeaderboardEntry[];
  performanceChart: PerformanceSummary;
  rating: RatingIndices;
  stats: CumulativeResultStats;
  student: ProfileInfo;
  subjects: SubjectResult[];
  summary: ResultSummary;
  teacherRemark: TeacherRemark;
}



export interface LeaderboardEntry {
  studentId: string;
  studentName: string;
  overallScore: number;
  position: number;
}



export interface AdminRemark {
  adminName: string;
  date: string;       // ISO date string
  remark: string;
  signature: string;
}

export interface AttendanceStatistics {
  attendanceRate: number;      // e.g., 0.95 for 95%
  totalAbsent: number;
  totalPresent: number;
  totalSchoolOpened: number;
}

interface AdminGetStudentResultDetail {
 data: StudentResultDetailsResponse
 message:string,
 status: string
}


interface AdminGetStudentResultDetailResponse {
 admin_getStudentResultDetails:AdminGetStudentResultDetail
}

const  ADMIN_GET_STUDENT_RESULT_DETAIL = gql`
 query Admin_getStudentResultDetails($input: AdminStudentResultDetailsInput!) {
  admin_getStudentResultDetails(input: $input) {
    message
    status
    data {
      adminRemark {
        adminName
        date
        remark
        signature
      }
      attendance {
        attendanceRate
        totalAbsent
        totalPresent
        totalSchoolOpened
      }
      leaderboard {
        overallScore
        position
        studentName
        studentId
      }
      performanceChart {
        gradeBands {
          count
          grade
          percentage
        }
      }
      rating {
        affective {
          rating
          trait
        }
        psychomotor {
          rating
          trait
        }
      }
      stats {
        averageScore
        grade
        totalMarksObtainable
        totalMarksObtained
        verdict
      }
      student {
        admissionNumber
        avatarUrl
        classLevel
        dateOfBirth
        fullName
        gender
        id
        session
      }
      subjects {
        additionalScores
        assignment
        ca
        classPosition
        exam
        grade
        quiz
        remark
        subject
        teacherComment
        total
      }
      summary {
        grade
        overallScore
        position
        totalStudents
        totalSubjects
      }
      teacherRemark {
        date
        remark
        signature
        teacherName
      }
    }
  }
}
`

interface Options {
 resultId:string
}

const useAdminGetStudentResultDetail = ({resultId}:Options) => {
  const { data, loading, error, refetch } = useQuery<AdminGetStudentResultDetailResponse>(ADMIN_GET_STUDENT_RESULT_DETAIL, {
           variables: {
             input:{
                resultId
             }
           },
           skip: !resultId,
         });
       
         
       
         return {
           loading,
           refetch,
           error,
           data: data?.admin_getStudentResultDetails?.data,
           message: data?.admin_getStudentResultDetails?.message,
           status: data?.admin_getStudentResultDetails?.status,
         };
}

export default useAdminGetStudentResultDetail

import { gql,useQuery } from "@apollo/client";

export interface PerformanceSummary {
  gradeBands: GradeBand[];
}


export interface GradeBand {
  count: number;
  grade: string;
  percentage: string;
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
  classLevelId?:string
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
  classAvg?: number;
}

export type AssessmentResultStatus =
  | "APPROVED"
  | "AWAITING_FEEDBACK"
  | "NOT_SUBMITTED"
  | "PENDING"
  | "REJECTED"
  | "DISAPPROVED"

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
      student {
        admissionNumber
        avatarUrl
        classLevel
        classLevelId
        dateOfBirth
        fullName
        gender
        id
        session
      }
      summary {
        grade
        overallScore
        position
        totalStudents
        status
        totalSubjects
      }
      stats {
        averageScore
        grade
        totalMarksObtainable
        totalMarksObtained
        verdict
      }
      leaderboard {
        overallScore
        position
        studentId
        studentName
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
      performanceChart {
        gradeBands {
          count
          grade
          percentage
        }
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
        classAvg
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

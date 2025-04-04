import useUserInfo from "@/hooks/useUserInfo";
import { gql, useQuery } from "@apollo/client"


interface OverallSummary {
 totalAbsent: number
 totalPresent:number
 totalLate: number
}

interface ClassLevel {
  classArms: { classArmName: string; id: string }[];
  className: string;
  id: string;
}

interface AttendanceSummary {
  attendanceRate: number;
  totalAbsent: number;
  totalPresent: number;
  totalLate: number;
  totalStudents:number
  classLevel: ClassLevel
}

interface AdminGetStudentAttendanceSummary {
  data:AttendanceSummary[]
  message: string;
  status: string;
  totalClassesInPeriod: number;
  overallSummary:OverallSummary
}

interface AdminGetStudentAttendanceSummaryResponse {
  Admin_getStudentAttendanceSummary: AdminGetStudentAttendanceSummary;
}

const ADMIN_GET_STUDENT_ATTENDANCE_SUMMARY = gql`
  query Admin_getStudentAttendance($filters: AttendanceSummaryFilterInput) {
    Admin_getStudentAttendanceSummary(filters: $filters) {
      message
      overallSummary {
        totalAbsent
        totalLate
        totalPresent
      }
      status
      totalClassesInPeriod
      data {
        attendanceRate
        classLevel {
          classArms {
            classArmName
            id
          }
          className
          id
        }
        totalAbsent
        totalLate
        totalPresent
        totalStudents
      }
    }
  }
`;

interface Options{
  classLevelId?: string
  dateRange?: {
    startDate: Date
    endDate: Date
  }
  termId?:string
  academicSessionId?:string
}

export function useAdminGetStudentsAttendanceSummary(options?: Options) {

  const user = useUserInfo();
  const { data, loading, error, refetch } = useQuery<AdminGetStudentAttendanceSummaryResponse>(ADMIN_GET_STUDENT_ATTENDANCE_SUMMARY, {
    variables: {
      filters: {
        classLevelId: options?.classLevelId,
        dateRange: options?.dateRange,
        termId: options?.termId,
        academicSessionId:options?.academicSessionId
      },
    },
  });

  console.log(data?.Admin_getStudentAttendanceSummary);

  return {
    loading,
    refetch,
    error,
    data: data?.Admin_getStudentAttendanceSummary,
    message: data?.Admin_getStudentAttendanceSummary.message,
    status: data?.Admin_getStudentAttendanceSummary.status,
  };

}

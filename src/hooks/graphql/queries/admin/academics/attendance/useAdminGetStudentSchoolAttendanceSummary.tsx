import { gql,useQuery } from "@apollo/client";
import useUserInfo from "@/hooks/useUserInfo";

interface OverallSummary {
  totalAbsent: number;
  totalPresent: number;
  totalLate: number;
  overallAttendanceRate:number
}

interface ClassLevel {
  classArms: { classArmName: string; id: string }[];
  className: string;
  id: string;
}

export interface AttendanceSummary {
  attendanceRate: number;
  totalAbsent: number;
  totalPresent: number;
  totalLate: number;
  totalStudents: number;
  classLevel: ClassLevel;
}

export interface AdminGetStudentSchoolAttendanceSummary {
  data: AttendanceSummary[];
  message: string;
  status: string;
  totalClassesInPeriod: number;
  overallSummary: OverallSummary;
}

interface AdminGetStudentAttendanceSummaryResponse {
  Admin_getStudentSchoolAttendanceSummary: AdminGetStudentSchoolAttendanceSummary;
}

const ADMIN_GET_STUDENT_SCHOOL_ATTENDANCE_SUMMARY = gql`
  query Admin_getStudentSchoolAttendanceSummary {
    Admin_getStudentSchoolAttendanceSummary {
      status
      totalClassesInPeriod
      message
      overallSummary {
        totalAbsent
        totalLate
        totalPresent
        overallAttendanceRate
      }
      data {
        classLevel {
          classArms {
            classArmName
            id
          }
          id
          className
        }
        totalAbsent
        attendanceRate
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
    skip?:boolean
  }
  
  export function useAdminGetStudentsSchoolAttendanceSummary(options?: Options) {
  
   
    const { data, loading, error, refetch } = useQuery<AdminGetStudentAttendanceSummaryResponse>(ADMIN_GET_STUDENT_SCHOOL_ATTENDANCE_SUMMARY, {
      variables: {
        filters: {
          classLevelId: options?.classLevelId,
          dateRange: options?.dateRange,
          termId: options?.termId,
          academicSessionId:options?.academicSessionId
        },
      },
      skip:options?.skip,
      fetchPolicy: 'no-cache',
    });
  
  
    return {
      loading,
      refetch,
      error,
      data: data?.Admin_getStudentSchoolAttendanceSummary,
      message: data?.Admin_getStudentSchoolAttendanceSummary.message,
      status: data?.Admin_getStudentSchoolAttendanceSummary.status,
    };
  
  }
  
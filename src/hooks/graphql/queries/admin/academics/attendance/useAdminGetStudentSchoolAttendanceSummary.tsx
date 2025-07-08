import { gql,useQuery } from "@apollo/client";
import useUserInfo from "@/hooks/useUserInfo";

interface OverallSummary {
  totalAbsent: number;
  totalPresent: number;
  totalLate: number;
  overallAttendanceRate:number
  totalStudents: number;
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
 query Admin_getStudentSchoolAttendanceSummary($filters: AttendanceSummaryFilterInput) {
  Admin_getStudentSchoolAttendanceSummary(filters: $filters) {
    message
    overallSummary {
      overallAttendanceRate
      totalAbsent
      totalLate
      totalPresent
      totalStudents
    }
    status
    totalClassesInPeriod
    data {
      attendanceRate
      classLevel {
        className
        id
        classArms {
          classArmName
          id
        }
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
      startDate: string
      endDate: string
    }
    termId?:string
    academicSessionId?:string
    skip?:boolean
  }
  
  export function useAdminGetStudentsSchoolAttendanceSummary({classLevelId,dateRange,termId,academicSessionId,skip}:Options) {
  
    
   
    const filters: any = {
      dateRange,
      termId,
      academicSessionId
    };
  
    if (classLevelId && classLevelId !== 'all') {
      filters.classLevelId = classLevelId;
    }
  
    const { data, loading, error, refetch } = useQuery<AdminGetStudentAttendanceSummaryResponse>(ADMIN_GET_STUDENT_SCHOOL_ATTENDANCE_SUMMARY, {
      variables: {
        filters
      },
      skip:!termId,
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
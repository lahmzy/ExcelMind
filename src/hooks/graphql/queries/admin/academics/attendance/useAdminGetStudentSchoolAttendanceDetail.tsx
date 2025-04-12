import { gql, useQuery } from "@apollo/client";

export interface DailySchoolAttendanceRecord {
  date: string
  status:"PRESENT"|"LATE"|"ABSENT"
}


interface AdminGetStudentAttendanceDetails {
  attendanceRate: number;
  totalAbsent: number;
  totalPresent: number;
  totalLate: number;
  status: string
  message:string
  data:DailySchoolAttendanceRecord[]
}


interface AdminGetStudentAttendanceDetailsResponse {
    Admin_getStudentSchoolAttendanceDetails:AdminGetStudentAttendanceDetails
}

const ADMIN_GET_STUEDENT_SCHOOL_ATTENDANCE_DETAILS = gql `
  query Admin_getStudentSchoolAttendanceDetails($filters: StudentSchoolAttendanceMonthlyFilterInput!) {
  Admin_getStudentSchoolAttendanceDetails(filters: $filters) {
    attendanceRate
    message
    status
    totalAbsent
    totalLate
    totalPresent
    data {
      date
      status
    }
  }
}
`
interface Options{
    classLevelId?: string;
    log?: "PRESENT" | "ABSENT" | "LATE" | "";
    termId?:string
    academicSessionId?:string
    studentId?:string
    month?:number
    year?:number
  }
  
export function useAdminGetStudentsSchoolAttendanceDetail({classLevelId,log,month,year,academicSessionId,studentId,termId}:Options) {
  
   
    const { data, loading, error, refetch } = useQuery<AdminGetStudentAttendanceDetailsResponse>(ADMIN_GET_STUEDENT_SCHOOL_ATTENDANCE_DETAILS, {
      variables: {
        filters: {
          studentId:studentId,
          classLevelId:classLevelId,
          termId:termId,
          academicSessionId:academicSessionId,
          log:log,
          month:month,
          year:year
        },
      },
    });
  

  
    return {
      loading,
      refetch,
      error,
      data: data?.Admin_getStudentSchoolAttendanceDetails,
      message: data?.Admin_getStudentSchoolAttendanceDetails?.message,
      status: data?.Admin_getStudentSchoolAttendanceDetails?.status,
    };
  
  }
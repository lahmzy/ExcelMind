import useUserInfo from "@/hooks/useUserInfo";
import { gql, useQuery } from "@apollo/client";

interface StudentInfo {
  email: string;
  fullName: string;
  id: string;
  avatarUrl:string
}

interface ClassLevel {
  classArms: { classArmName: string; id: string }[];
  className: string;
  id: string;
}

interface StudentAttendanceRecord {
  attendanceDate: Date;
  classLevel: ClassLevel;
  id: string;
  status: "ABSENT" | "LATE" | "PRESENT";
  student: StudentInfo;
  classesAttended: string;
}

interface AdminGetStudentSchoolAttendance {
  data: StudentAttendanceRecord[];
  message: string;
  status: string;
}

interface AdminGetStudentAttendanceResponse {
  Admin_getStudentSchoolAttendance: AdminGetStudentSchoolAttendance;
}

export const ADMIN_GET_STUDENTS_SCHOOL_ATTENDANCE = gql`
 query Admin_getStudentSchoolAttendance($filters: StudentAttendanceFilterInput) {
  Admin_getStudentSchoolAttendance(filters: $filters) {
    message
    status
    data {
      attendanceDate
      classesAttended
      id
      classLevel {
        classArms {
          id
          classArmName
        }
        id
        className
      }
      status
      student {
        avatarUrl
        email
        fullName
        id
      }
    }
  }
}
`;

export function useAdminGetStudentSchoolAttendance(options?: {
    classLevelId?: string;
    status?: "PRESENT" | "ABSENT" | "LATE";
    termId?:string
    academicSessionId?:string
    studentId?:string
    attendanceDate?:string
  }) {

    const user = useUserInfo();
    const { data, loading, error, refetch } = useQuery<AdminGetStudentAttendanceResponse>(ADMIN_GET_STUDENTS_SCHOOL_ATTENDANCE, {
      variables: {
        filters: {
          classLevelId: options?.classLevelId,
          status: options?.status,
          termId:options?.termId,
          attendanceDate:options?.attendanceDate,
          studentId:options?.studentId
  
        },
      },
      skip: user?.role !== "owner" && user?.role !== "admin",
    });
  
    return {
      loading,
      refetch,
      error,
      data: data?.Admin_getStudentSchoolAttendance.data ?? [],
      message: data?.Admin_getStudentSchoolAttendance.message,
      status: data?.Admin_getStudentSchoolAttendance.status,
    };
  }

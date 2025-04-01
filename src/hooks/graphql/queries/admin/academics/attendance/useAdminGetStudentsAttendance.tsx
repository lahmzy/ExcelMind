import useUserInfo from "@/hooks/useUserInfo";
import { gql, useQuery } from "@apollo/client";

interface StudentInfo {
  email: string;
  fullName: string;
  id: string;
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
  classesAttended:string
}

interface AdminGetStudentAttendance {
  data: StudentAttendanceRecord[];
  message: string;
  status: string;
}

interface AdminGetStudentAttendanceResponse {
  Admin_getStudentAttendance: AdminGetStudentAttendance;
}

export const ADMIN_GET_STUDENTS_ATTENDANCE = gql`
  query Admin_getStudentAttendance($filters: StudentAttendanceFilterInput) {
    Admin_getStudentAttendance(filters: $filters) {
      data {
        classesAttended
        classLevel {
          className
          classArms {
            classArmName
            id
          }
        }
        id
        status
        student {
          email
          fullName
          id
        }
        attendanceDate
      }
      message
      status
    }
  }
`;


export function useAdminGetStudentsAttendance(options?: {
  classLevelId?: string;
  status?: "PRESENT" | "ABSENT" | "LATE";
  termId?:string
  academicSessionId?:string
  studentId?:string
  attendanceDate?:string
}) {
  const user = useUserInfo();
  const { data, loading, error, refetch } = useQuery<AdminGetStudentAttendanceResponse>(ADMIN_GET_STUDENTS_ATTENDANCE, {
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
    data: data?.Admin_getStudentAttendance.data ?? [],
    message: data?.Admin_getStudentAttendance.message,
    status: data?.Admin_getStudentAttendance.status,
  };
}

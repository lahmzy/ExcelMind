import AdminSidebar from "@/components/admin/Sidebar";
import { gql,useQuery } from "@apollo/client";

export type ClassNameEnum =
  | "KG1"
  | "KG2"
  | "NUR1"
  | "NUR2"
  | "NUR3"
  | "PRY1"
  | "PRY2"
  | "PRY3"
  | "PRY4"
  | "PRY5"
  | "PRY6"
  | "JSS1"
  | "JSS2"
  | "JSS3"
  | "SS1"
  | "SS2"
  | "SS3";

export interface StudentClassLevel {
  classArmName: string;
  className: ClassNameEnum;
  displayName: string;
  id: string;
}

interface TeachersClassAttendanceRow {
  assignedClasses: StudentClassLevel[];
  attendanceInfo: string;
  attendanceRemark: string;
  avatarUrl: string;
  classProgress: string;
  classesToBeTaught: string;
  email: string;
  fullName: string;
  subjects: string[];
  teacherId: string;
}

interface AdminGetTeacherClassAttendanceSummary {
  message: string;
  status: string;
  data: TeachersClassAttendanceRow[];
}

interface AdminGetTeacherClassAttendanceSummaryResponse {
    admin_getTeacherClassAttendanceSummary: AdminGetTeacherClassAttendanceSummary;
}

const ADMIN_GET_TEACHER_CLASS_ATTENDANCE_SUMMARY = gql`
  query Query($filters: TeacherClassAttendanceSummaryInput!) {
    admin_getTeacherClassAttendanceSummary(filters: $filters) {
      message
      status
      data {
        assignedClasses {
          classArmName
          className
          displayName
          id
        }
        attendanceInfo
        attendanceRemark
        avatarUrl
        classProgress
        classesToBeTaught
        email
        fullName
        subjects
        teacherId
      }
    }
  }
`;


interface Options{
    date?: string
    status?: "LATE" | "MISSED" | "TAUGHT"
}

const useAdminGetTeacherClassAttendanceSummary = ({date,status}:Options) => {
 
     const { data, loading, error, refetch } = useQuery<AdminGetTeacherClassAttendanceSummaryResponse>(ADMIN_GET_TEACHER_CLASS_ATTENDANCE_SUMMARY, {
          variables: {
            filters: {
             date:date,
             status:status
            },
          },
        });
      
      
        return {
          loading,
          refetch,
          error,
          data: data?.admin_getTeacherClassAttendanceSummary?.data ?? [],
          message: data?.admin_getTeacherClassAttendanceSummary.message,
          status: data?.admin_getTeacherClassAttendanceSummary.status,
        };
      
}

export default useAdminGetTeacherClassAttendanceSummary

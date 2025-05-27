import { gql,useQuery } from "@apollo/client";
import useUserInfo from "@/hooks/useUserInfo";

export interface TeacherAttendanceStudentSummary {
  email: string;
  fullName: string;
  id: string;
  status: string;
  totalAbsent: number;
  totalLate: number;
  totalPresent: number;
}

interface ClassAttendanceSummary {
  attendanceTaken: boolean
  data: TeacherAttendanceStudentSummary[];
  message: string;
  status: string;
}

interface ClassAttendanceSummaryResponse {
  teacher_getClassAttendanceSummary: ClassAttendanceSummary;
}

const TEACHER_GET_CLASS_ATTENDANCE_SUMMARY = gql`
  query Teacher_getClassAttendanceSummary($filters: TeachersAttendanceSummaryFilterInput!) {
    teacher_getClassAttendanceSummary(filters: $filters) {
     attendanceTaken
      data {
        id
        fullName
        email
        status
        totalAbsent
        totalLate
        totalPresent
      }
    }
  }
`;

interface Options {
 attendanceDate: string
 classLevelId: string
}

const useClassAttendanceSummary = ({attendanceDate,classLevelId}:Options) => {
  
  const user = useUserInfo();
  const { data, loading, error, refetch } = useQuery<ClassAttendanceSummaryResponse>(TEACHER_GET_CLASS_ATTENDANCE_SUMMARY, {
    skip: user?.role !== "teacher" || !classLevelId,
    fetchPolicy: "network-only", 
    variables: {
      filters: {
        classLevelId: classLevelId,
        attendanceDate:attendanceDate
      }
    },
  });

  return {
    loading,
    refetch,
    error,
    data: data?.teacher_getClassAttendanceSummary,
    message: data?.teacher_getClassAttendanceSummary?.message,
    status: data?.teacher_getClassAttendanceSummary?.status,
  };
};

export default useClassAttendanceSummary;

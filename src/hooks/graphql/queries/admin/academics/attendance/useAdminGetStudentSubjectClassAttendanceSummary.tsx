import { gql, useQuery } from "@apollo/client";

interface StudentDailyAttendanceInfo {
  attendanceLabel: string;
  attendanceStatus: string;
  attendedClassesToday: number;
  avatarUrl?: string;
  classProgress: string;
  fullName: string;
  missedClassesToday: number;
  studentId: string;
  totalClassesToday: number;
}

interface AdminGetStudentSubjectClassAttendanceSummary {
  message: string;
  status: string;
  data: StudentDailyAttendanceInfo[];
}

interface AdminGetStudentSubjectClassAttendanceSummaryResponse {
  Admin_getStudentSubjectClassAttendanceSummary: AdminGetStudentSubjectClassAttendanceSummary;
}

const ADMIN_GET_STUDENT_SUBJECT_CLASS_ATTENDANCE_SUMMARY = gql`
  query Admin_getStudentSubjectClassAttendanceSummary($filters: DailySubjectAttendanceSummaryInput!) {
    Admin_getStudentSubjectClassAttendanceSummary(filters: $filters) {
      message
      status
      data {
        attendanceLabel
        attendanceStatus
        attendedClassesToday
        avatarUrl
        classProgress
        fullName
        missedClassesToday
        studentId
        totalClassesToday
      }
    }
  }
`;

interface Options {
  classLevelId?: string;
  log?: "PRESENT" | "ABSENT" | "LATE" | "";
  termId?: string;
  academicSessionId?: string;
  studentId?: string;
  date?: string;
}

export function useAdminGetStudentsSubjectClassAttendanceSummary({
  classLevelId,
  log,
  termId,
  academicSessionId,
  studentId,
  date,
}: Options) {
  const { data, loading, error, refetch } = useQuery<AdminGetStudentSubjectClassAttendanceSummaryResponse>(
    ADMIN_GET_STUDENT_SUBJECT_CLASS_ATTENDANCE_SUMMARY,
    {
      variables: {
        filters:  {
          classLevelId: classLevelId,
          log: log,
          termId: termId,
          date: date,
          academicSessionId: academicSessionId,
        },
      },
      skip: !classLevelId
    },
  );

  console.log(data?.Admin_getStudentSubjectClassAttendanceSummary)

  return {
    loading,
    refetch,
    error,
    data: data?.Admin_getStudentSubjectClassAttendanceSummary?.data ?? [],
    message: data?.Admin_getStudentSubjectClassAttendanceSummary.message,
    status: data?.Admin_getStudentSubjectClassAttendanceSummary.status,
  };
}

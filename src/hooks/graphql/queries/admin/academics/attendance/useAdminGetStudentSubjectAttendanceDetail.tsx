import { gql, useQuery } from "@apollo/client";

interface SubjectAttendanceRecord {
    date: string;
    status: "ABSENT" | "LATE" | "PRESENT"
    subject: string;
    time: string;
  }



interface AdminGetStudentSubjectAttendanceDetail {
    attendanceRate: number;
    data: SubjectAttendanceRecord[];
    message: string;
    schoolAttendanceRate: number;
    status: string;
    totalAbsent: number;
    totalLate: number;
    totalPresent: number;
}

interface AdminGetStudentSubjectAttendanceDetailResponse {
  getStudentSubjectAttendanceDetails: AdminGetStudentSubjectAttendanceDetail
}

const ADMIN_GET_STUDENT_SUBJECT_ATTENDANCE_DETAIL = gql`
 query GetStudentSubjectAttendanceDetails($filters: StudentSubjectAttendanceFilterInput!) {
  getStudentSubjectAttendanceDetails(filters: $filters) {
    totalAbsent
    totalLate
    totalPresent
    status
    message
    schoolAttendanceRate
    attendanceRate
    data {
      date
      status
      subject
      time
    }
  }
}
`

interface Options {
    log?: "ABSENT" | "LATE" | "PRESENT";
    date?: string
    studentId: string;
  }

const useAdminGetStudentSubjectAttendanceDetail = ({date,log,studentId}:Options) => {
   const { data, loading, error, refetch } = useQuery<AdminGetStudentSubjectAttendanceDetailResponse>(ADMIN_GET_STUDENT_SUBJECT_ATTENDANCE_DETAIL,
      {
        variables: {
          filters: {
            studentId,
            date,
            log
          },
        },
      },
    );
  
    return {
      loading,
      refetch,
      error,
      data: data?.getStudentSubjectAttendanceDetails,
      message: data?.getStudentSubjectAttendanceDetails.message,
      status: data?.getStudentSubjectAttendanceDetails.status,
    };
}

export default useAdminGetStudentSubjectAttendanceDetail

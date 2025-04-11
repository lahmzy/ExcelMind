import { gql,useQuery } from "@apollo/client";

interface SubjectClassCoverage {
  className: string;
  coverageRate: number;
  missed: number;
  subjectName: string;
  taught: number;
}

interface TeacherClassAttendanceTableRow {
  className: string;
  date: string;
  status: "LATE" | "MISSED" | "TAUGHT";
  subjectName: string;
  timeRange: string;
}

interface AdminGetTeacherClassAttendanceDetails {
  avatarUrl: string;
  email: string;
  fullName: string;
  message: string;
  overallCoverage: number;
  status: string;
  totalMissed: number;
  totalTaught: number;
  coverageBreakdown: SubjectClassCoverage[];
  subjects: string[];
  table: TeacherClassAttendanceTableRow[];
}

interface AdminGetTeacherClassAttendanceDetailsResponse {
  admin_getTeacherClassAttendanceDetails: AdminGetTeacherClassAttendanceDetails;
}

const ADMIN_GET_TEACHER_CLASS_ATTENDANCEDETAILS = gql`
  query Admin_getTeacherClassAttendanceDetails($filters: TeacherClassAttendanceDetailsFilterInput!) {
    admin_getTeacherClassAttendanceDetails(filters: $filters) {
      avatarUrl
      email
      fullName
      message
      overallCoverage
      status
      totalMissed
      totalTaught
      coverageBreakdown {
        className
        coverageRate
        missed
        subjectName
        taught
      }
      subjects
      table {
        className
        date
        status
        subjectName
        timeRange
      }
    }
  }
`;

interface Options {
    classLevelId?: string;
    date?:string
    academicSessionId?:string
    subjectId?:string
    termId?: string
    teacherId?:string
    status?:string
}

const useAdminGetTeacherClassAttendanceDetails = ({classLevelId,date,academicSessionId,subjectId,termId,teacherId,status}:Options) => {

      const { data, loading, error, refetch } = useQuery<AdminGetTeacherClassAttendanceDetailsResponse>(ADMIN_GET_TEACHER_CLASS_ATTENDANCEDETAILS, {
              variables: {
                filters: {
                 date:date,
                 status:status,
                 classLevelId:classLevelId,
                 subjectId,
                 termId,
                 teacherId,
                 academicSessionId
                },
              },
            });
          
          
            return {
              loading,
              refetch,
              error,
            data: data?.admin_getTeacherClassAttendanceDetails ?? {},
              message: data?.admin_getTeacherClassAttendanceDetails.message,
              status: data?.admin_getTeacherClassAttendanceDetails.status,
            };
};

export default useAdminGetTeacherClassAttendanceDetails;

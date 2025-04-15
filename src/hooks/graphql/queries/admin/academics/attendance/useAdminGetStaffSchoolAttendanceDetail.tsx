import { gql, useQuery } from "@apollo/client";
import { ClassNameEnum } from "./useAdminGetTeacherClassAttendanceSummary";

interface StaffAttendanceRecord {
  checkInTime: string;
  date: string;
  status: "ABSENT" | "LATE" | "PRESENT";
}

export interface StudentClassLevel {
  classArmName: string;
  className: ClassNameEnum;
  displayName: string;
  id: string;

}

interface StaffMetaInfo {
  avatarUrl?: string;
  department?: string;
  email: string;
  fullName: string;
  jobRole?: string;
  subjects: string[];
  assignedClasses: StudentClassLevel[];
}

interface StaffAttendanceSummaryInfo {
  attendanceRate: number;
  totalAbsent: number;
  totalLate: number;
  totalPresent: number;
}

interface StaffSchoolAttendanceDetail {
  records: StaffAttendanceRecord[];
  staff: StaffMetaInfo;
  summary: StaffAttendanceSummaryInfo;
}

interface AdminGetStaffSchoolAttendanceDetail {
  data: StaffSchoolAttendanceDetail;
  message: string;
  status: string;
}

interface AdminGetStaffSchoolAttendanceDetailResponse {
  admin_getStaffSchoolAttendanceDetails: AdminGetStaffSchoolAttendanceDetail;
}

const ADMIN_GET_STAFF_SCHOOL_ATTENDANCE_DETAIL = gql`
  query Admin_getStaffSchoolAttendanceDetails($filters: StaffAttendanceDetailsFilterInput!) {
    admin_getStaffSchoolAttendanceDetails(filters: $filters) {
      message
      status
      data {
        records {
          checkInTime
          date
          status
        }
        staff {
          avatarUrl
          department
          email
          fullName
          jobRole
          subjects
          assignedClasses {
            classArmName
            className
            displayName
            id
          }
        }
        summary {
          attendanceRate
          totalAbsent
          totalLate
          totalPresent
        }
      }
    }
  }
`;

interface Options {
  month?: string;
  termId?: string;
  log?: "ABSENT" | "LATE" | "PRESENT";
  category: "OTHER" | "TEACHER";
  academicSessionId?: string;
  staffId: string;
}

const useAdminGetStaffSchoolAttendanceDetail = ({ month, termId, log, category, academicSessionId, staffId }: Options) => {
  const { data, loading, error, refetch } = useQuery<AdminGetStaffSchoolAttendanceDetailResponse>(
    ADMIN_GET_STAFF_SCHOOL_ATTENDANCE_DETAIL,
    {
      variables: {
        filters: {
          staffId: staffId,
          month: month,
          log: log,
          category: category,
          academicSessionId: academicSessionId,
          termId: termId,
        },
      },
    },
  );

  return {
    loading,
    refetch,
    error,
    data: data?.admin_getStaffSchoolAttendanceDetails?.data,
    message: data?.admin_getStaffSchoolAttendanceDetails.message,
    status: data?.admin_getStaffSchoolAttendanceDetails.status,
  };
};

export default useAdminGetStaffSchoolAttendanceDetail;

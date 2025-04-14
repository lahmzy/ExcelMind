import { ClassNameEnum } from "../../academics/attendance/useAdminGetTeacherClassAttendanceSummary";
import { gql,useQuery } from "@apollo/client";

interface AttendanceCountSummary {
    attendanceRate: number
    total: number
    totalAbsent:number
    totalLate:number
    totalPresent:number
}

interface StudentClassLevel {
  classArmName: string;
  className: ClassNameEnum;
  displayName: string;
  id: string;
}

interface ManualStaffAttendanceRecord {
  assignedClasses: StudentClassLevel[];
  avatarUrl?: string;
  checkInTime?: string;
  classTeacherFor: StudentClassLevel[];
  department?: string;
  email: string;
  fullName: string;
  jobRole?: string;
  staffId: string;
  status: "ABSENT" | "LATE" | "PRESENT"
  subjects?: string[];
}


interface AdminGetManualStaffAttendance {
    message: string
    status: string
    data: ManualStaffAttendanceRecord[]
    summary: AttendanceCountSummary[]
}

interface AdminGetManualStaffAttendanceResponse {
  admin_getManualStaffAttendance: AdminGetManualStaffAttendance
}

const ADMIN_GET_MANUAL_STAFF_ATTENDANCE = gql`
 query Admin_getManualStaffAttendance($filters: ManualStaffAttendanceFilterInput!) {
  admin_getManualStaffAttendance(filters: $filters) {
    message
    status
    summary {
      attendanceRate
      total
      totalAbsent
      totalLate
      totalPresent
    }
    data {
      avatarUrl
      checkInTime
      department
      email
      fullName
      jobRole
      status
      staffId
      subjects
      assignedClasses {
        classArmName
        className
        displayName
        id
      }
      classTeacherFor {
        classArmName
        className
        displayName
        id
      }
    }
  }
}
`

interface Options{
    date: string
    department?: string
    jobRole?: string
    log?:"ABSENT" | "LATE" | "PRESENT"
    category: "OTHER" | "TEACHER"
}

const useAdminGetGetManualStaffAttendance = ({date,department,jobRole,log,category}:Options) => {
     const { data, loading, error, refetch } = useQuery<AdminGetManualStaffAttendanceResponse>(ADMIN_GET_MANUAL_STAFF_ATTENDANCE, {
            variables: {
              filters: {
               date:date,
               log:log,
               category:category,
               department:department,
               jobRole:jobRole
              },
            },
          });
      
        
          return {
            loading,
            refetch,
            error,
            data: data?.admin_getManualStaffAttendance?.data ?? [],
            message: data?.admin_getManualStaffAttendance.message,
            status: data?.admin_getManualStaffAttendance.status,
          };
}

export default useAdminGetGetManualStaffAttendance

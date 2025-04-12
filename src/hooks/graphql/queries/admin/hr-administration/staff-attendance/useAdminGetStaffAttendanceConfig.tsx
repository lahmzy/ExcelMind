import { gql,useQuery } from "@apollo/client";


interface StaffAttendanceConfigItem {
  attendanceEndTime: string;
  attendanceStartTime: string;
  category: "OTHER" | "TEACHER";
  lateMarkingEndTime: string;
  lateMarkingStartTime: string;
}

interface AdminGetStaffAttendanceConfig {
  data: StaffAttendanceConfigItem[]
  message: string;
  status: string;
}

interface AdminGetStaffAttendanceConfigResponse {
  admin_getStaffAttendanceConfig: AdminGetStaffAttendanceConfig;
}

const ADMIN_GET_STAFF_ATTENDANCE_CONFIG = gql `
 query Admin_getStaffAttendanceConfig {
  admin_getStaffAttendanceConfig {
    status
    message
    data {
      attendanceEndTime
      attendanceStartTime
      category
      lateMarkingEndTime
      lateMarkingStartTime
    }
  }
}
`
export function useAdminGetStaffAttendanceConfig() {
  
   
    const { data, loading, error, refetch } = useQuery<AdminGetStaffAttendanceConfigResponse>(ADMIN_GET_STAFF_ATTENDANCE_CONFIG, {
      variables: {

      },
    });
  
  
    return {
      loading,
      refetch,
      error,
      data: data?.admin_getStaffAttendanceConfig?.data ?? [],
      message: data?.admin_getStaffAttendanceConfig.message,
      status: data?.admin_getStaffAttendanceConfig.status,
    };
  
  }

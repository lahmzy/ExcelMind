import { gql } from "@apollo/client";

export const ADMIN_UPSERT_STAFF_ATTENDANCE_CONFIG = gql`
  mutation Admin_upsertStaffAttendanceConfig($input: StaffAttendanceConfigInputArray!) {
    admin_upsertStaffAttendanceConfig(input: $input) {
      status
      message
    }
  }
`;

export const ADMIN_SAVE_MANUAL_STAFF_ATTENDANCE = gql`
  mutation Admin_saveManualStaffAttendance($input: SaveManualStaffAttendanceInput!) {
    admin_saveManualStaffAttendance(input: $input) {
      message
      status
    }
  }
`;

export const ADMIN_UPDATE_STAFF_DETAILS = gql`
  mutation Admin_updateStaffDetails($input: EditStaffInput!) {
    admin_updateStaffDetails(input: $input) {
      message
      status
    }
  }
`;

import { gql } from "@apollo/client";

export const REPORT_TIMETABLE_CONFLICT = gql`
  mutation Teacher_flagTimetablePeriodAsConflict($flagTimetablePeriodAsConflict: FlagTimetableConflictInput!) {
    teacher_flagTimetablePeriodAsConflict(flagTimetablePeriodAsConflict: $flagTimetablePeriodAsConflict) {
      message
      status
    }
  }
`;

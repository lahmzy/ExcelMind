import { gql, useQuery } from "@apollo/client";

export interface IConflictData {
  conflictMeta: {
    alternativeDay: string;
    alternativePeriodId: string;
    alternativeTime: string;
    conflictingPeriods: {
      endTime: string;
      id: string;
      startTime: string;
      subjectId: string;
      teacherId: string;
    }[];
    reasonForUnavailability: string;
    rejected: boolean;
    rejectionReason: string | null;
  };
  day: string;
  endTime: string;
  id: string;
  startTime: string;
  subjectName: string;
  teacherId: string;
  teacherName: string;
}

interface IResponse {
  data: IConflictData[];
  message: string;
  status: string;
}

interface IQuery {
  admin_getTimetableConflicts: IResponse;
}

export const GET_TIMETABLE_CONFLICT = gql`
  query Admin_getTimetableConflicts {
    admin_getTimetableConflicts {
      data {
        conflictMeta {
          alternativeDay
          alternativePeriodId
          alternativeTime
          conflictingPeriods {
            endTime
            id
            startTime
            subjectId
            teacherId
          }
          reasonForUnavailability
          rejected
          rejectionReason
        }
        day
        endTime
        id
        startTime
        subjectName
        teacherId
        teacherName
      }
      message
      status
    }
  }
`;

export const useAdminTimetableScheduleConflict = () => {
  const { data, loading, error } = useQuery<IQuery>(GET_TIMETABLE_CONFLICT);

  return {
    data: data?.admin_getTimetableConflicts.data,
    message: data?.admin_getTimetableConflicts.message,
    status: data?.admin_getTimetableConflicts.status,
    loading,
    error,
  };
};

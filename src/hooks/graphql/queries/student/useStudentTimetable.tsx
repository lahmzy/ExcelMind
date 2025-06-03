import { gql, useQuery } from "@apollo/client";
import { TimetableResultData } from "../admin/academics/timetable/useAdminTimetable";

interface QueryResult {
  data: TimetableResultData[];
  message: string;
  status: string;
}

interface Response {
  student_getClassTimetable: QueryResult;
}
export const GET_STUDENT_TIMETABLE = gql`
  query Student_getClassTimetable {
    student_getClassTimetable {
      data {
        academicSessionId
        classLevelId
        days {
          day
          id
          periods {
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
            endTime
            hasConflict
            id
            isFreePeriod
            startTime
            subject {
              code
              description
              id
              isCompulsory
              passMark
              subjectName
              teachers {
                admissionNumber
                avatarUrl
                country
                firstName
                fullName
                id
                lastName
                phoneNumber
                state
                timeZone
              }
            }
            subjectId
            teacher {
              admissionNumber
              avatarUrl

              firstName
              fullName
              id
              lastName
              phoneNumber
              state
            }
            virtualClassroom {
              chatroomUUID
              description
              id
              isActive
              isRecurring
              name
              recurringDay
              recurringEndTime
              recurringStartTime
              roomUUID
              whiteboardRoomUUID
            }
          }
        }
        id
        isForAllArms
        status
        structure {
          assemblyDays
          assemblyEndTime
          assemblyStartTime
          breakPeriods {
            endTime
            name
            startTime
          }
          classLevelId
          id
          isDefault
          schoolActivitiesEndTime
          schoolActivitiesStartTime
          schoolDays
          totalPeriodsPerDay
        }
      }
      message
      status
    }
  }
`;

export const useStudentTimetable = () => {
  const { data, loading, error, refetch } = useQuery<Response>(GET_STUDENT_TIMETABLE);

  return {
    data: data?.student_getClassTimetable?.data,
    message: data?.student_getClassTimetable?.message,
    status: data?.student_getClassTimetable?.status,
    isLoading: loading,
    error,
    refetch,
  };
};

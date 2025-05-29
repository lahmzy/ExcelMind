import { gql, useQuery } from "@apollo/client";
import { TimetableResultData } from "../admin/academics/timetable/useAdminTimetable";

interface QueryResult {
  data: TimetableResultData[];
  message: string;
  status: string;
}

interface Response {
  teacher_getAssignedSubjectsTimetables: QueryResult;
}
export const GET_TEACHER_SUBJECT_TIMETABLE = gql`
  query Teacher_getAssignedSubjectsTimetables($input: TeacherGetTimetableInput!) {
    teacher_getAssignedSubjectsTimetables(input: $input) {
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
              assignedClasses {
                classArmName
                className
              }
              avatarUrl
              classLevel {
                classArmName
                className
              }
              classTeacherFor {
                classArmName
                className
              }
              country
              firstName
              fullName
              id
              lastName
              phoneNumber
              state
              subjects {
                code
                description
                id
                isCompulsory
                isEligibleForVirtualClassroom
                passMark
                subjectName
                teachers {
                  admissionNumber

                  avatarUrl

                  country
                  firstName
                  fullName
                  isHRComplete
                  lastName
                  phoneNumber
                  state
                  timeZone
                }
              }
              timeZone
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

export const useTeacherSubjectTimetable = (academicSessionId?: string) => {
  const { data, loading, error, refetch } = useQuery<Response>(GET_TEACHER_SUBJECT_TIMETABLE, {
    variables: {
      input: {
        academicSessionId: academicSessionId,
      },
    },
    skip: !academicSessionId,
    fetchPolicy: "network-only",
  });

  console.log({ data });
  return {
    data: data?.teacher_getAssignedSubjectsTimetables?.data,
    message: data?.teacher_getAssignedSubjectsTimetables?.message,
    status: data?.teacher_getAssignedSubjectsTimetables?.status,
    isLoading: loading,
    error,
    refetch,
  };
};

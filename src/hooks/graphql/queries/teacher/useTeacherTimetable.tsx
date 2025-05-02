import { gql, useQuery } from "@apollo/client";
import { TimetableResultData } from "../admin/academics/timetable/useAdminTimetable";

interface QueryResult {
  data: TimetableResultData[];
  message: string;
  status: string;
}

interface Response {
  teacher_getTimetables: QueryResult;
}
export const GET_TEACHER_TIMETABLE = gql`
  query Teacher_getTimetables($input: TeacherGetAssignedTimetableInput!) {
    teacher_getTimetables(input: $input) {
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

export const useTeacherTimetable = (queryParams?: { classArmIds?: string[]; academicSessionId?: string }) => {
  const { data, loading, error, refetch } = useQuery<Response>(GET_TEACHER_TIMETABLE, {
    variables: {
      input: { academicSessionId: queryParams?.academicSessionId },
      // input: { ...queryParams },
    },
    fetchPolicy: "network-only",
  });

  return {
    data: data?.teacher_getTimetables?.data,
    message: data?.teacher_getTimetables?.message,
    status: data?.teacher_getTimetables?.status,
    isLoading: loading,
    error,
    refetch,
  };
};

import { ITimetableDay } from "@/store/admin-tempTimetable-store";
import { gql, useQuery } from "@apollo/client";

export interface TimetableResultData {
  academicSessionId: string;
  classLevelId: string;
  days: ITimetableDay[];
  id: string;
  isForAllArms: boolean;
  status: string;
  structure: {
    assemblyDays: string[];
    assemblyEndTime: string;
    assemblyStartTime: string;
    breakPeriods: {
      endTime: string;
      name: string;
      startTime: string;
    }[];
    classLevelId: string;
    id: string;
    isDefault: boolean;
    schoolActivitiesEndTime: string;
    schoolActivitiesStartTime: string;
    schoolDays: string[];
    totalPeriodsPerDay: number;
  };
}

interface Result {
  data: TimetableResultData[];
  message: string;
  status: string;
}

interface Response {
  admin_getTimetables: Result;
}

export const GET_TIMETABLE_QUERY = gql`
  query Admin_getTimetables($input: GetTimetableInput!) {
    admin_getTimetables(input: $input) {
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

export const useAdminTimetables = (queryParams: { classArmId?: string; timetableStructureId?: string }) => {
  const { data, loading, error, refetch } = useQuery<Response>(GET_TIMETABLE_QUERY, {
    variables: {
      input: { ...queryParams },
    },
    fetchPolicy: "network-only",
  });

  return {
    data: data?.admin_getTimetables?.data,
    message: data?.admin_getTimetables?.message,
    status: data?.admin_getTimetables?.status,
    isLoading: loading,
    error,
    refetch,
  };
};

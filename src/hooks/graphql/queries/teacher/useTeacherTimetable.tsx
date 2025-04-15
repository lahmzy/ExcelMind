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
  query Teacher_getTimetables($input: GetTimetableInput!) {
    teacher_getTimetables(input: $input) {
      data {
        academicSessionId
        days {
          day
          id
          periods {
            day {
              day
              id
            }
            endTime
            id
            isFreePeriod
            startTime
            subject {
              applicableClasses {
                classArmName
                className
              }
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
      }
      message
      status
    }
  }
`;

export const useTeacherTimetable = (queryParams: {
  classArmId?: string;
  classLevelId?: string;
  timetableStructureId?: string;
}) => {
  const { data, loading, error, refetch } = useQuery<Response>(GET_TEACHER_TIMETABLE, {
    variables: {
      input: { ...queryParams },
    },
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

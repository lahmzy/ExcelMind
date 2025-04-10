import { gql, useQuery } from "@apollo/client";
interface Periods {
  endTime: string;
  id: string;
  isFreePeriod: boolean;
  startTime: string;
  subject: {
    applicableClasses: {
      classArmName: string;
      className: string;
    };
    code: string;
    description: string;
    id: string;
    isCompulsory: boolean;
    passMark: string;
    subjectName: string;
  };
  subjectId: string;
}
interface ResultData {
  academicSessionId: string;
  days: {
    day: string;
    id: string;
    periods: {
      day: {
        day: string;
        id: string;
      };
      endTime: string;
      id: string;
      isFreePeriod: string;
      startTime: string;
      subject: {
        applicableClasses: {
          classArmName: string;
          className: string;
        };
        code: string;
        description: string;
        id: string;
        isCompulsory: boolean;
        passMark: string;
        subjectName: string;
      };
      subjectId: string;
      teacher: {
        admissionNumber: string;
        assignedClasses: {
          classArmName: string;
          className: string;
        }[];
        avatarUrl: string;
        classLevel: {
          classArmName: string;
          className: string;
        }[];
        classTeacherFor: {
          classArmName: string;
          className: string;
        }[];
        country: string;
        fullName: string;
        id: string;
      };
    }[];
  }[];
  id: string;
  isForAllArms: boolean;
  status: string;
}

interface Result {
  data: ResultData[];
  message: string;
  status: string;
}

interface Response {
  getTimetables: Result;
}

export const GET_TIMETABLE_QUERY = gql`
  query Admin_getTimetables($input: GetTimetableInput!) {
    admin_getTimetables(input: $input) {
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

export const useAdminTimetables = (queryParams: { classArmId?: string; classLevelId: string; timetableStructureId?: string }) => {
  const { data, loading, error, refetch } = useQuery<Response>(GET_TIMETABLE_QUERY, {
    variables: {
      input: { ...queryParams },
    },
  });

  return {
    data: data?.getTimetables?.data,
    message: data?.getTimetables?.message,
    status: data?.getTimetables?.status,
    isLoading: loading,
    error,
    refetch,
  };
};

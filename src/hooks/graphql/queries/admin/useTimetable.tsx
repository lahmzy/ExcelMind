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
        periods: Periods[];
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
    }[];
  }[];
  isForAllArms: boolean;
  name: string;
  structure: {
    assemblyDays: string[];
    assemblyEndTime: string;
    assemblyStartTime: string;
    breakPeriods: {
      endTime: string;
      name: string;
      startTime: string;
    }[];
    isDefault: boolean;
    schoolActivitiesEndTime: string;
    schoolActivitiesStartTime: string;
    schoolDays: string[];
    totalPeriodsPerDay: number;
  };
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
  query GetTimetables($input: GetTimetableInput!) {
    getTimetables(input: $input) {
      data {
        academicSessionId
        days {
          day
          id
          periods {
            day {
              day
              id
              periods {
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
                }
                subjectId
              }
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
            }
            subjectId
          }
        }
        isForAllArms
        name
        structure {
          assemblyDays
          assemblyEndTime
          assemblyStartTime
          breakPeriods {
            endTime
            name
            startTime
          }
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

export const useTimetables = (queryParams: { classArmId?: string; classLevelId: string; timetableStructureId?: string }) => {
  const { data, loading, error, refetch } = useQuery<Response>(GET_TIMETABLE_QUERY, {
    variables: {
      input: { ...queryParams },
    },
    skip: !queryParams.timetableStructureId,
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

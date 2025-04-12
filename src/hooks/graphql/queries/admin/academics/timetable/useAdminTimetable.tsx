import { ITimetableDay } from "@/store/admin-tempTimetable-store";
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
    passMark: number;
    subjectName: string;
  };
  subjectId: string;
}
export interface TimetableResultData {
  academicSessionId: string;
  days: ITimetableDay[];
  id: string;
  isForAllArms: boolean;
  status: string;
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
      message
      status
      data {
        academicSessionId
        days {
          day
          id
          periods {
            endTime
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
                  classArm {
                    classArmName
                    className
                  }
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
    }
  }
`;

export const useAdminTimetables = (queryParams: {
  classArmId?: string;
  classLevelId?: string;
  timetableStructureId?: string;
}) => {
  const { data, loading, error, refetch } = useQuery<Response>(GET_TIMETABLE_QUERY, {
    variables: {
      input: { ...queryParams },
    },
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

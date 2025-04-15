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

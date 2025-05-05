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

export const useTeacherSubjectTimetable = (queryParams: { academicSessionId?: string }) => {
  const { data, loading, error, refetch } = useQuery<Response>(GET_TEACHER_SUBJECT_TIMETABLE, {
    variables: {
      input: { academicSessionId: queryParams.academicSessionId || "" },
    },
    skip: !!queryParams.academicSessionId,
  });

  return {
    data: data?.teacher_getAssignedSubjectsTimetables?.data,
    message: data?.teacher_getAssignedSubjectsTimetables?.message,
    status: data?.teacher_getAssignedSubjectsTimetables?.status,
    isLoading: loading,
    error,
    refetch,
  };
};

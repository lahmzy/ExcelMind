import { gql, useQuery } from "@apollo/client";

export interface DailyTimetable {
  classId: string;
  className: string;
  day: string;
  endTime: string;
  periodId: string;
  startTime: string;
  subjectId: string;
  subjectName: string;
}

interface QueryResult {
  data: DailyTimetable[];
  message: string;
  status: string;
}

interface Response {
  teacher_getDailyTimetable: QueryResult;
}

export const GET_TEACHER_DAILY_TIMETABLE = gql`
  query Teacher_getDailyTimetable($input: TeacherDailyTimetableInput!) {
    teacher_getDailyTimetable(input: $input) {
      data {
        classId
        className
        day
        endTime
        periodId
        startTime
        subjectId
        subjectName
      }
      message
      status
    }
  }
`;

export const useTeacherDailyTimetable = (input: { academicSessionId: string; date: string }) => {
  const { data, loading, error } = useQuery<Response>(GET_TEACHER_DAILY_TIMETABLE, {
    variables: {
      input,
    },
    skip: !!input.academicSessionId,
  });

  return {
    data: data?.teacher_getDailyTimetable.data,
    message: data?.teacher_getDailyTimetable.message,
    status: data?.teacher_getDailyTimetable.status,
    error,
    loading,
  };
};

export default useTeacherDailyTimetable;

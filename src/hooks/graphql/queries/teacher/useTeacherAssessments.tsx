import { gql, useQuery } from "@apollo/client";
import { ResponseData } from "../admin/academics/timetable/useAssessmentTimetable";

export interface AssessmentTimetableResponse {
  data: { items: ResponseData[] };
  message: string;
  status: string;
}

interface QueryResponse {
  teacher_getAssessmentTimetables: AssessmentTimetableResponse;
}

export const GET_TEACHER_ASSESSMENTS = gql`
  query Teacher_getAssessmentTimetables($input: TeacherGetAssessmentTimetableInput!) {
    teacher_getAssessmentTimetables(input: $input) {
      data {
        items {
          classId
          className
          timetable {
            classId
            className
            subjects {
              assessmentEndDate
              assessmentStartDate
              assessmentType
              assessmentTypeId
              date
              endTime
              formattedDate
              formattedTime
              invigilators {
                id
                name
              }
              startTime
              status
              subjectId
              subjectName
              timetableId
            }
          }
        }
      }
      message
      status
    }
  }
`;

const useTeacherAssessments = (input?: { academicSessionId?: string; classArmId?: string; status?: "DRAFT" | "SUBMITTED" }) => {
  const { data, loading, error, refetch } = useQuery<QueryResponse>(GET_TEACHER_ASSESSMENTS, {
    variables: {
      input: input,
    },
    fetchPolicy: "network-only",
  });
  return {
    data: data?.teacher_getAssessmentTimetables?.data?.items,
    message: data?.teacher_getAssessmentTimetables?.message || "",
    status: data?.teacher_getAssessmentTimetables?.status || "",
    loading,
    error,
    refetch,
  };
};

export default useTeacherAssessments;

import { gql, useQuery } from "@apollo/client";
import { AssessmentTimetableResponse } from "../admin/academics/timetable/useAssessmentTimetable";

interface QueryResponse {
  teacher_getAssignedSubjectsAssessmentTimetables: AssessmentTimetableResponse;
}

export const GET_TEACHER_CLASS_ASSESSMENT_TIMETABLE = gql`
  query Teacher_getAssignedSubjectsAssessmentTimetables {
    teacher_getAssignedSubjectsAssessmentTimetables {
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

const useTeacherSubjectAssessmentTimetable = () => {
  const { data, loading, error, refetch } = useQuery<QueryResponse>(GET_TEACHER_CLASS_ASSESSMENT_TIMETABLE);

  return {
    data: data?.teacher_getAssignedSubjectsAssessmentTimetables.data,
    message: data?.teacher_getAssignedSubjectsAssessmentTimetables.message,
    status: data?.teacher_getAssignedSubjectsAssessmentTimetables.status,
    isLoading: loading,
    refetch,
    error,
  };
};
export default useTeacherSubjectAssessmentTimetable;

import { gql } from "@apollo/client";

export const TEACHER_UPDATE_STUDENT_ASSESSMENT_RESULT = gql`
 mutation Teacher_updateStudentAssessmentResult($input: UpdateStudentAssessmentResultInput!) {
  teacher_updateStudentAssessmentResult(input: $input) {
    message
    status
  }
}
`
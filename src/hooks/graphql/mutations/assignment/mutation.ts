import { gql } from "@apollo/client";

export const CREATE_OR_EDIT_ASSIGNMENT = gql`
  mutation Teacher_createUpdateAssignment($createUpdateAssignmentInput: CreateUpdateAssignmentInput!) {
    teacher_createUpdateAssignment(createUpdateAssignmentInput: $createUpdateAssignmentInput) {
      message
      status
    }
  }
`;

export const STUDENT_CREATE_UPDATE_ASSESSMENT_SUBMISSION = gql`
mutation Student_createUpdateAssessmentSubmission($input: AssessmentSubmissionInput!) {
  student_createUpdateAssessmentSubmission(input: $input) {
    data {
      status
      state
      result {
        score
        maxScore
        answeredQuestions
        scorePercentage
        totalQuestions
      }
    }
    status
    message
  }
}
`

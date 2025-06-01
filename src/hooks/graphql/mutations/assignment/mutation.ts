import { gql } from "@apollo/client";

export const CREATE_OR_EDIT_ASSIGNMENT = gql`
  mutation Teacher_createUpdateAssignment($createUpdateAssignmentInput: CreateUpdateAssignmentInput!) {
    teacher_createUpdateAssignment(createUpdateAssignmentInput: $createUpdateAssignmentInput) {
      message
      status
    }
  }
`;

export const STUDENT_CREATE_UPDATE_ASSIGNMENT_SUBMISSION = gql `
 mutation Student_createUpdateAssignmentSubmission($input: AssessmentSubmissionInput!) {
  student_createUpdateAssignmentSubmission(input: $input) {
    message
    status
    data {
      result {
        type
        totalQuestions
        score
      }
      status
      state
      progress
    }
  }
}
`

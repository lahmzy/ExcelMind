import { gql } from '@apollo/client';

export const TEACHER_UPDATE_CREATE_ASSESSMENT = gql`
 mutation Teacher_createUpdateAssessment($input: CreateUpdateAssessmentInput!) {
  teacher_createUpdateAssessment(input: $input) {
    message
    status
  }
}
`

// Add the missing mutation for updating assessment settings
export const TEACHER_UPDATE_ASSESSMENT_SETTINGS = gql`
 mutation Teacher_updateAssessmentSettings($input: UpdateAssessmentSettingsInput!) {
  teacher_updateAssessmentSettings(input: $input) {
    status
    message
  }
}
`
export const TEACHER_REVIEW_ASSESSMENT_SUBMISSION = gql`
 mutation Teacher_reviewAssessmentSubmission($input: AssessmentSubmissionReviewInput!) {
  teacher_reviewAssessmentSubmission(input: $input) {
    status
    message
  }
}
`
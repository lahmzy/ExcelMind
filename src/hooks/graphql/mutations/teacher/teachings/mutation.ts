import { gql } from '@apollo/client';

export const TEACHER_UPDATE_CREATE_ASSESSMENT = gql`
 mutation Teacher_createUpdateAssessment($input: CreateUpdateAssessmentInput!) {
  teacher_createUpdateAssessment(input: $input) {
    message
    status
  }
}
`
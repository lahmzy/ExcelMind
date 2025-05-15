import { gql } from '@apollo/client';

export const TEACHER_UPDATE_CREATE_ASSIGNMENT = gql`
 mutation Teacher_createUpdateAssignment($createUpdateAssignmentInput: CreateUpdateAssignmentInput!) {
  teacher_createUpdateAssignment(createUpdateAssignmentInput: $createUpdateAssignmentInput) {
    message
    status
  }
}
`
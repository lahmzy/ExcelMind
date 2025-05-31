import { gql } from "@apollo/client";

export const ADMIN_REVIEW_CLASS_RESULT = gql` 
  mutation Admin_reviewClassResult($input: AdminClassResultReviewInput!) {
  admin_reviewClassResult(input: $input) {
    message
    status
    data {
      disapprovalComment
      feedback
      lastUpdated
      newStatus
      percentageCompleted
      termId
      classLevelId
    }
  }
}
`;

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

export const ADMIN_REVIEW_STUDENT_RESULT = gql`
mutation Admin_reviewStudentResult($input: AdminStudentResultReviewInput!) {
  admin_reviewStudentResult(input: $input) {
    status
    message
    result {
      adminRemark
      affectiveSummary
      avatarUrl
      disapprovalComment
      fullName
      feedback
      grade
      teacherRemark
      teacherSignatureUrl
      status
    }
  }
}
`

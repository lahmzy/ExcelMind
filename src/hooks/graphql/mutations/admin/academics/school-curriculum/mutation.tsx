import { gql } from "@apollo/client";

export const ADMIN_CREATE_SIMPLE_CURRICULUM = gql`
  mutation Admin_createSimpleCurriculum($input: CreateSimpleCurriculumInput!) {
    admin_createSimpleCurriculum(input: $input) {
      status
      message
      data {
        classLevel
        approvedBy {
          avatarUrl
          email
          fullName
          id
        }
        createdBy {
          id
          fullName
          email
          avatarUrl
        }
        description
        comments {
          user {
            id
            fullName
            email
            avatarUrl
          }
        }
        created_at
        id
        status
        title
        updated_at
        resources {
          description
          fileName
          fileSize
          fileType
          title
          type
          url
        }
      }
    }
  }
`;

export const ADMIN_APPROVE_CURRICULUM = gql`
  mutation Admin_approveCurriculum($curriculumId: String!, $feedback: String!, $feedbackFiles: [String!]) {
    admin_approveCurriculum(curriculumId: $curriculumId, feedback: $feedback, feedbackFiles: $feedbackFiles) {
      message
      status
      data {
        comments {
          user {
            id
            avatarUrl
            fullName
            email
          }
        }
        id
        description
        created_at
        status
        title
        updated_at
        classLevel
        approvedBy {
          fullName
          email
          avatarUrl
          id
        }
      }
    }
  }
`;

export const ADMIN_CREATE_LESSON_PLAN_STRUCTURE = gql`
  mutation Admin_createLessonPlanStructure($input: CreateLessonPlanStructureInput!) {
    admin_createLessonPlanStructure(input: $input) {
      message
      status
      data {
        autoRemindTeachers
        id
        specialInstructions
        submissionDayOfTheWeek
        timeOfTheDay
        publisher {
          classArm {
            className
            classArmName
          }
          lastName
          fullName
          firstName
        }
      }
    }
  }
`;

export const ADMIN_APPROVE_LESSON_PLAN = gql`
  mutation Admin_approveLessonPlan($feedback: String!, $feedbackFiles: [String!]!, $lessonPlanId: String!) {
    admin_approveLessonPlan(feedback: $feedback, feedbackFiles: $feedbackFiles, lessonPlanId: $lessonPlanId) {
      status
      message
    }
  }
`;

export const ADMIN_REJECT_LESSON_PLAN = gql`
  mutation Admin_rejectLessonPlan($feedback: String!, $feedbackFiles: [String!]!, $lessonPlanId: String!) {
    admin_rejectLessonPlan(feedback: $feedback, feedbackFiles: $feedbackFiles, lessonPlanId: $lessonPlanId) {
      message
      status
      data {
        approvedBy {
          avatarUrl
          email
          fullName
          id
        }
        created_at
        evaluationMethods
        fileSize
        fileName
        fileType
      }
    }
  }
`;

export const ADMIN_REJECT_CURRICULUM = gql`
  mutation Admin_rejectCurriculum($curriculumId: String!, $feedback: String!, $feedbackFiles: [String!]!) {
    admin_rejectCurriculum(curriculumId: $curriculumId, feedback: $feedback, feedbackFiles: $feedbackFiles) {
      status
      message
      data {
        created_at
        description
        approvedAt
        approvedBy {
          avatarUrl
          email
          fullName
          id
        }
      }
    }
  }
`;

export const ADMIN_REQUEST_LESSON_PLAN_SUBMISSION = gql`
  mutation Admin_requestLessonPlanSubmission($input: RequestLessonPlanSubmissionInput!) {
    admin_requestLessonPlanSubmission(input: $input) {
      status
      message
    }
  }
`;
export const ADMIN_REQUEST_CURRICULUM_SUBMISSION = gql`
  mutation Admin_requestCurriculumSubmission($input: RequestCurriculumSubmissionInput!) {
    admin_requestCurriculumSubmission(input: $input) {
      status
      message
    }
  }
`;
export const ADMIN_ADD_COMMENTS_TO_CURRICULUM = gql`
  mutation Admin_addCommentToCurriculum($comment: String!, $curriculumId: String!, $attachments: [String!]) {
    admin_addCommentToCurriculum(comment: $comment, curriculumId: $curriculumId, attachments: $attachments) {
      status
      message
    }
  }
`;

export const ADMIN_ADD_COMMENTS_LESSON_PLAN = gql`
  mutation Admin_addCommentToLessonPlan($comment: String!, $lessonPlanId: String!, $attachments: [String!]) {
    admin_addCommentToLessonPlan(comment: $comment, lessonPlanId: $lessonPlanId, attachments: $attachments) {
      message
      status
    }
  }
`;

export const ADMIN_UPDATE_CURRICULUM = gql`
  mutation Admin_updateCurriculum($adminUpdateCurriculumId: String!, $input: CreateCurriculumInput!) {
    admin_updateCurriculum(id: $adminUpdateCurriculumId, input: $input) {
      message
      status
      data {
        approvedAt
        classLevel
        created_at
        fileType
        fileSize
        id
        description
      }
    }
  }
`;
export const ADMIN_DELETE_CURRICULUM = gql`
  mutation Admin_deleteCurriculum($curriculumId: String!) {
    admin_deleteCurriculum(curriculumId: $curriculumId) {
      status
      message
    }
  }
`;

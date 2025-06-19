import { gql } from "@apollo/client";

export const TEACHER_CREATE_CURRICULUM = gql`
  mutation Teacher_createCurriculum($input: CreateCurriculumInput!) {
    teacher_createCurriculum(input: $input) {
      message
      status
    }
  }
`;

export const TEACHER_UPDATE_CURRICULUM = gql`
  mutation Teacher_updateCurriculum($teacherUpdateCurriculumId: String!, $input: CreateCurriculumInput!) {
    teacher_updateCurriculum(id: $teacherUpdateCurriculumId, input: $input) {
      message
      status
    }
  }
`;

export const TEACHER_CREATE_LESSON_PLAN = gql`
  mutation Teacher_createLessonPlan($input: CreateLessonPlanInput!) {
    teacher_createLessonPlan(input: $input) {
      message
      status
    }
  }
`;

export const TEACHER_UPDATE_LESSON_PLAN = gql`
  mutation Teacher_updateLessonPlan($teacherUpdateLessonPlanId: String!, $input: CreateLessonPlanInput!) {
    teacher_updateLessonPlan(id: $teacherUpdateLessonPlanId, input: $input) {
      message
      status
    }
  }
`;

export const TEACHER_ADD_COMMENT_TO_LESSON_PLAN = gql`
  mutation Teacher_addCommentToLessonPlan($comment: String!, $lessonPlanId: String!) {
    teacher_addCommentToLessonPlan(comment: $comment, lessonPlanId: $lessonPlanId) {
      message
      status
    }
  }
`;

export const TEACHER_ADD_COMMENT_TO_CURRICULUM = gql`
  mutation Teacher_addCommentToCurriculum($comment: String!, $curriculumId: String!) {
    teacher_addCommentToCurriculum(comment: $comment, curriculumId: $curriculumId) {
      message
      status
    }
  }
`;

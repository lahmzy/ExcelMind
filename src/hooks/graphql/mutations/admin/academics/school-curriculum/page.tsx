import { gql } from "@apollo/client";

export const ADMIN_CREATE_SIMPLE_CURRICULIM = gql`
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
`

export const ADMIN_APPROVE_CURRICULUM = gql`
 mutation Admin_approveCurriculum($curriculumId: String!) {
  admin_approveCurriculum(curriculumId: $curriculumId) {
    status
    message
    data {
      approvedAt
      approvedBy {
        avatarUrl
        email
        fullName
        id
      }
      created_at
      status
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
`

export const ADMIN_CREATE_LESSON_PLAN_STRUCTURE = gql`
 mutation Admin_createLessonPlanStructure($input: CreateLessonPlanStructureInput!) {
  admin_createLessonPlanStructure(input: $input) {
    message
    status
    data {
      autoRemindTeachers
      id
      submissionDayOfTheWeek
      submissionFrequency
      specialInstructions
      timeOfTheDay
      templateUrls
    }
  }
}
`
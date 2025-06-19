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
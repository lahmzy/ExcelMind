import { gql } from '@apollo/client';

export const TEACHER_CREATE_LIBRARY_TOPIC = gql`
  mutation Teacher_createLibraryTopic($input: TeacherCreateLibraryTopicInput!) {
    teacher_createLibraryTopic(input: $input) {
      id
      name
      description
      organizationId
      subjectId
      message
      status
    }
  }
`;
import { gql, useMutation } from '@apollo/client';

// GraphQL mutation
export const TEACHER_DELETE_LIBRARY_TOPIC = gql`
  mutation Teacher_deleteLibraryTopic($input: TeacherDeleteLibraryTopicInput!) {
    teacher_deleteLibraryTopic(input: $input)
  }
`;
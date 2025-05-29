import { gql, useQuery } from '@apollo/client';

// Query input
export interface TeacherGetLibraryTopicByIdInput {
  id: string;
}

// Returned topic data
export interface LibraryTopicById {
  id: string;
  name: string;
  organizationId: string;
  status: string;
  subjectId: string;
  message?: string;
}

// GraphQL response type
interface TeacherGetLibraryTopicByIdResponse {
  teacher_getLibraryTopicById: LibraryTopicById;
}

// Variables type
interface TeacherGetLibraryTopicByIdVars {
  input: TeacherGetLibraryTopicByIdInput;
}

// GraphQL query
export const TEACHER_GET_LIBRARY_TOPIC_BY_ID = gql`
  query Teacher_getLibraryTopicById($input: TeacherGetLibraryTopicByIdInput!) {
    teacher_getLibraryTopicById(input: $input) {
      id
      message
      name
      organizationId
      status
      subjectId
    }
  }
`;

// Custom hook
const useTeacherGetLibraryTopicById = (input: TeacherGetLibraryTopicByIdInput) => {
  const { data, loading, error, refetch } = useQuery<
    TeacherGetLibraryTopicByIdResponse,
    TeacherGetLibraryTopicByIdVars
  >(TEACHER_GET_LIBRARY_TOPIC_BY_ID, {
    variables: { input },
    fetchPolicy: 'cache-and-network',
  });

  return {
    loading,
    error,
    refetch,
    topic: data?.teacher_getLibraryTopicById ?? null,
  };
};

export default useTeacherGetLibraryTopicById;

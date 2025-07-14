import { gql, useQuery } from "@apollo/client";

// Types for query input
export interface TeacherGetLibraryTopicsInput {
  subjectId?: string;
  organizationId?: string;
  page?: number;
  pageSize?: number;
}

// Types for each topic item
export interface LibraryTopic {
  id: string;
  organizationId: string;
  status: string;
  subjectId: string;
  name: string;
  message?: string;
}

// GraphQL response shape
interface TeacherGetLibraryTopicsResponse {
  teacher_getLibraryTopics: {
    message: string;
    status: string;
    topics: LibraryTopic[];
  };
}

// Query variables
interface TeacherGetLibraryTopicsVars {
  input: TeacherGetLibraryTopicsInput;
}

// GraphQL query
export const TEACHER_GET_LIBRARY_TOPICS = gql`
  query Teacher_getLibraryTopics($input: TeacherGetLibraryTopicsInput!) {
    teacher_getLibraryTopics(input: $input) {
      message
      status
      topics {
        id
        organizationId
        status
        subjectId
        name
        message
      }
    }
  }
`;

// Custom hook
const useTeacherGetLibraryTopics = (input: TeacherGetLibraryTopicsInput) => {
  const { data, loading, error, refetch } = useQuery<TeacherGetLibraryTopicsResponse, TeacherGetLibraryTopicsVars>(
    TEACHER_GET_LIBRARY_TOPICS,
    {
      variables: { input },
      fetchPolicy: "cache-and-network",
      skip: !input.subjectId,
    },
  );

  return {
    loading,
    error,
    refetch,
    data: data?.teacher_getLibraryTopics.topics ?? [],
    message: data?.teacher_getLibraryTopics.message,
    status: data?.teacher_getLibraryTopics.status,
  };
};

export default useTeacherGetLibraryTopics;

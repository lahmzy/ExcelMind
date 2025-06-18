import { gql, useQuery } from '@apollo/client';

// Shape of the input object – adjust fields to match your GraphQL input type
export interface StudentGetLibraryTopicsInput {
  subjectId?: string;
  // add other fields here as defined in your schema
}

// Type for each returned topic
export interface LibraryTopicType {
  id: string;
  message: string;
  name: string;
  organizationId: string;
  status: string;
  subjectId: string;
}

// Shape of the GraphQL response
interface StudentGetLibraryTopicsResponse {
  student_getLibraryTopics: {
    message: string;
    status: string;
    topics: LibraryTopicType[];
  };
}

// The GraphQL query
export const STUDENT_GET_LIBRARY_TOPICS = gql`
  query Student_getLibraryTopics($input: StudentGetLibraryTopicsInput!) {
    student_getLibraryTopics(input: $input) {
      message
      status
      topics {
        id
        message
        name
        organizationId
        status
        subjectId
      }
    }
  }
`;

// Custom React hook
const useStudentGetLibraryTopics = (input: StudentGetLibraryTopicsInput) => {
  const { data, loading, error, refetch } = useQuery<StudentGetLibraryTopicsResponse>(
    STUDENT_GET_LIBRARY_TOPICS,
    {
      variables: { input },
    }
  );

  return {
    loading,
    error,
    refetch,
    topics: data?.student_getLibraryTopics?.topics ?? [],
    message: data?.student_getLibraryTopics?.message,
    status: data?.student_getLibraryTopics?.status,
  };
};

export default useStudentGetLibraryTopics;

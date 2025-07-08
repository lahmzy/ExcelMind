import { gql, useQuery } from "@apollo/client";

interface ResponseData {
  currentSession: {
    id: string;
    isCurrent: boolean;
    sessionYear: string;
    terms: {
      academicSessionName: string;
      endDate: string;
      id: string;
      isCurrent: boolean;
      name: string;
      startDate: string;
    }[];
  };
  currentTerm: {
    academicSessionName: string;
    endDate: string;
    id: string;
    isCurrent: boolean;
    name: string;
    startDate: string;
  };
  sessions: {
    id: string;
    isCurrent: boolean;
    sessionYear: string;
  }[];
}

interface QueryResponse {
  data: ResponseData;
  message: string;
  status: string;
}

interface QueryResult {
  student_getTermSessionOptions: QueryResponse;
}

export const GET_STUDENT_TERM_SESSION_OPTIONS = gql`
  query Student_getTermSessionOptions {
    student_getTermSessionOptions {
      data {
        currentSession {
          id
          isCurrent
          sessionYear
          terms {
            academicSessionName
            endDate
            id
            isCurrent
            name
            startDate
          }
        }
        currentTerm {
          academicSessionName
          endDate
          id
          isCurrent
          name
          startDate
        }
        sessions {
          id
          isCurrent
          sessionYear
        }
      }
      message
      status
    }
  }
`;

export const useStudentSchoolSessionInfo = () => {
  const { data, loading, error, refetch } = useQuery<QueryResult>(GET_STUDENT_TERM_SESSION_OPTIONS);
  return {
    data: data?.student_getTermSessionOptions.data,
    message: data?.student_getTermSessionOptions?.message || "",
    status: data?.student_getTermSessionOptions?.status || "",
    terms: data?.student_getTermSessionOptions?.data.currentSession.terms || [],
    isLoading: loading,
    error,
    refetch,
  };
};

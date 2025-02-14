import { gql, useQuery } from "@apollo/client";

export interface SessionData {
  endDate: string;
  id: string;
  sessionYear: string;
  startDate: string;
}

interface AcademicSessionResponse {
  data: SessionData;
  message: string;
  status: string;
}

interface GetAcademicSessionResponse {
  getAcademicSessions: AcademicSessionResponse;
}

export const GET_ACADEMIC_SESSION = gql`
  query GetAcademicSessions($sessionYear: String!) {
    getAcademicSessions(sessionYear: $sessionYear) {
      data {
        endDate
        id
        sessionYear
        startDate
      }
      message
      status
    }
  }
`;

export function useAcademicSession(sessionYear: string) {
  const { data, loading, error, refetch } = useQuery<GetAcademicSessionResponse>(GET_ACADEMIC_SESSION, {
    variables: { sessionYear },
  });
  return {
    academicYear: data?.getAcademicSessions.data,
    message: data?.getAcademicSessions.message,
    status: data?.getAcademicSessions.status,
    isLoading: loading,
    refetch,
    error,
  };
}

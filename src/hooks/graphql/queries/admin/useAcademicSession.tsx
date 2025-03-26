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
  getAcademicSession: AcademicSessionResponse;
}

export const GET_ACADEMIC_SESSION = gql`
  query GetAcademicSession($sessionYear: String!) {
    getAcademicSession(sessionYear: $sessionYear) {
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

export function useAcademicSession(sessionYear?: string) {
  const { data, loading, error, refetch } = useQuery<GetAcademicSessionResponse>(GET_ACADEMIC_SESSION, {
    variables: { sessionYear: sessionYear || "" },
    skip: !sessionYear,
  });

  console.log(data);
  return {
    academicYear: data?.getAcademicSession.data,
    message: data?.getAcademicSession.message,
    status: data?.getAcademicSession.status,
    isLoading: loading,
    refetch,
    error,
  };
}

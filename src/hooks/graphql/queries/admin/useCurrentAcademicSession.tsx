import useUserInfo from "@/hooks/useUserInfo";
import { gql, useQuery } from "@apollo/client";

export interface SessionData {
  endDate: string;
  id: string;
  sessionYear: string;
  startDate: string;
  numberOfTerms: number;
}

interface AcademicSessionResponse {
  data: SessionData;
  message: string;
  status: string;
}

interface GetAcademicSessionResponse {
  getAcademicSession: AcademicSessionResponse;
}

export const GET_CURRENT_ACADEMIC_SESSION = gql`
  query GetAcademicSession($sessionYear: String) {
    getAcademicSession(sessionYear: $sessionYear) {
      data {
        endDate
        id
        numberOfTerms
        sessionYear
        startDate
      }
      message
      status
    }
  }
`;

export function useCurrentAcademicSession() {
  const user = useUserInfo();

  
  const { data, loading, error, refetch } = useQuery<GetAcademicSessionResponse>(GET_CURRENT_ACADEMIC_SESSION, {
    skip: user?.role !== "owner" && user?.role !== "admin",
  });

  console.log(data)
  return {
    academicYear: data?.getAcademicSession.data,
    message: data?.getAcademicSession.message,
    status: data?.getAcademicSession.status,
    isLoading: loading,
    refetch,
    error,
  };
}

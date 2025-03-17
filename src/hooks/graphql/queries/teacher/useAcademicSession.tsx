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
  teacher_getAcademicSession: AcademicSessionResponse;
}

const GET_TEACHER_ACADEMIC_SESSION = gql`
  query Teacher_getAcademicSession($sessionYear: String) {
    teacher_getAcademicSession(sessionYear: $sessionYear) {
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

export function useTeacherCurrentAcademicSession(sessionYear?: string) {
  const user = useUserInfo();
  const { data, loading, error, refetch } = useQuery<GetAcademicSessionResponse>(GET_TEACHER_ACADEMIC_SESSION, {
    variables: { sessionYear: sessionYear || "" },
    skip: user?.role !== "teacher",
  });
  return {
    academicYear: data?.teacher_getAcademicSession.data,
    message: data?.teacher_getAcademicSession.message,
    status: data?.teacher_getAcademicSession.status,
    isLoading: loading,
    refetch,
    error,
  };
}

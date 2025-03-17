import { gql, useQuery } from "@apollo/client";
import { useTeacherCurrentAcademicSession } from "../teacher/useAcademicSession";
import { useCurrentAcademicSession } from "./useCurrentAcademicSession";

export interface Term {
  endDate: string;
  name: string;
  id: string;
  startDate: string;
  termPlacementPosition: number;
}

interface TermsResponse {
  data: Term[];
  message: string;
  status: string;
}

interface GetTermResponse {
  getTerms: TermsResponse;
}

export const GET_SCHOOL_TERMS = gql`
  query GetTerms($academicSessionId: String!) {
    getTerms(academicSessionId: $academicSessionId) {
      data {
        endDate
        name
        id
        startDate
        termPlacementPosition
      }
      message
      status
    }
  }
`;

export function useTerms() {
  const { academicYear, isLoading: isAcademicYearLoading } = useCurrentAcademicSession();
  const { academicYear: teacherAcademicYear, isLoading: isTeacherAcademicYearLoading } = useTeacherCurrentAcademicSession();

  const { data, loading, error, refetch } = useQuery<GetTermResponse>(GET_SCHOOL_TERMS, {
    variables: { academicSessionId: academicYear?.id || teacherAcademicYear?.id || "" },
    skip: !academicYear?.id && !teacherAcademicYear?.id,
  });

  return {
    terms: data?.getTerms.data ?? [],
    message: data?.getTerms.message,
    status: data?.getTerms.status,
    isLoading: loading || isAcademicYearLoading || isTeacherAcademicYearLoading,
    error,
    refetch,
  };
}

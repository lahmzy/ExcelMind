import { gql, useQuery } from "@apollo/client";
import { useCurrentAcademicSession } from "./useCurrentAcademicSession";

export interface Term {
  endDate: string;
  name: string;
  id: string;
  startDate: string;
  termPlacementPosition: number;
  isActive?:boolean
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
        isActive
      }
      message
      status
    }
  }
`;

export function useTerms() {
  const { academicYear, isLoading: isAcademicYearLoading } = useCurrentAcademicSession();

  const { data, loading, error, refetch } = useQuery<GetTermResponse>(GET_SCHOOL_TERMS, {
    variables: { academicSessionId: academicYear?.id },
    skip: !academicYear?.id,
  });

  return {
    terms: data?.getTerms.data ?? [],
    message: data?.getTerms.message,
    status: data?.getTerms.status,
    isLoading: loading || isAcademicYearLoading,
    error,
    refetch,
  };
}

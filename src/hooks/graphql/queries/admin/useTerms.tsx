import { gql, useQuery } from "@apollo/client";

export interface Term {
  endDate: string;
  name: string;
  startDate: string;
  termPlacementPosition: number;
}

interface TermsResponse {
  data: Term[];
  message: string;
  status: string;
}

interface GetTermResponse {
  getClassLevels: TermsResponse;
}

export const GET_SCHOOL_TERMS = gql`
  query GetTerms($academicSessionId: String!) {
    getTerms(academicSessionId: $academicSessionId) {
      data {
        endDate
        name
        startDate
        termPlacementPosition
      }
      message
      status
    }
  }
`;

export function useTerms(academicSessionId?: string) {
  const { data, loading, error, refetch } = useQuery<GetTermResponse>(GET_SCHOOL_TERMS, {
    variables: { academicSessionId: academicSessionId || "" },
  });

  return {
    terms: data?.getClassLevels.data ?? [],
    message: data?.getClassLevels.message,
    status: data?.getClassLevels.status,
    isLoading: loading,
    error,
    refetch,
  };
}

import { gql, useQuery } from "@apollo/client";
import { useTeacherCurrentAcademicSession } from "../teacher/useAcademicSession";

export interface Term {
  endDate: string;
  name: string;
  id: string;
  startDate: string;
  termPlacementPosition: number;
  isActive?: boolean;
}

interface TermsResponse {
  data: Term[];
  message: string;
  status: string;
}

interface GetTermResponse {
  teacher_getTerms: TermsResponse;
}

export const GET_TEACHER_SCHOOL_TERMS = gql`
  query Teacher_getTerms($academicSessionId: String!) {
    teacher_getTerms(academicSessionId: $academicSessionId) {
      data {
        endDate
        id
        name
        startDate
        termPlacementPosition
        isActive
      }
      message
      status
    }
  }
`;

export function useTeacherTerms() {
  const { academicYear: teacherAcademicYear, isLoading: isTeacherAcademicYearLoading } = useTeacherCurrentAcademicSession();

  const { data, loading, error, refetch } = useQuery<GetTermResponse>(GET_TEACHER_SCHOOL_TERMS, {
    variables: { academicSessionId: teacherAcademicYear?.id || "" },
    skip: !teacherAcademicYear?.id,
  });

  return {
    terms: data?.teacher_getTerms.data ?? [],
    message: data?.teacher_getTerms.message,
    status: data?.teacher_getTerms.status,
    isLoading: loading || isTeacherAcademicYearLoading,
    error,
    refetch,
  };
}

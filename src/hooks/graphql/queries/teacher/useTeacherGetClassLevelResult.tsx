import { gql, useQuery } from "@apollo/client";

type AssessmentResultClassVerdict = "CONDITIONAL_PASS" | "FAIL" | "PASS";

interface StudentUserType {
  admissionNumber?: string;
  avatarUrl?: string;
  email: string;
  firstName?: string;
  id: string;
  lastName?: string;
}

interface AssessmentResultSummary {
  classVerdict: AssessmentResultClassVerdict;
  compulsorySubjectsPassed: number;
  grade: string;
  totalCompulsorySubjects: number;
}

export interface ClassLevelResult {
  classPosition: number;
  grade: string;
  id: string;
  overallScore: number;
  resultSummary: AssessmentResultSummary;
  student: StudentUserType;
  totalSubjectsTaken: number;
}

interface OffsetMetadata {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

interface PaginatedClassResult {
  items: ClassLevelResult[];
  metaData: OffsetMetadata;
}

interface TeacherGetClassLevelResult {
  data: PaginatedClassResult;
  message: string;
  status: string;
}

interface TeacherGetClassLevelResultResponse {
  teacher_getClassLevelResults: TeacherGetClassLevelResult;
}

const TEACHER_GET_CLASS_LEVEL_RESULT = gql`
 query Teacher_getClassLevelResults($classLevelId: String!, $paginationArgs: OffsetPaginationArgs!, $termId: String!, $filter: ClassLevelResultFilterInput) {
  teacher_getClassLevelResults(classLevelId: $classLevelId, paginationArgs: $paginationArgs, termId: $termId, filter: $filter) {
    message
    status
    data {
      metadata {
        hasNextPage
        hasPreviousPage
        page
        pageSize
        totalItems
        totalPages
      }
      items {
        id
        overallScore
        status
        student {
          lastName
          id
          overallScore
          grade
          classPosition
          totalSubjectsTaken
          resultSummary {
            classVerdict
          }
          student {
            admissionNumber
            avatarUrl
            email
            firstName
            id
            lastName
          }
        }
        totalSubjectsTaken
        resultSummary {
          compulsorySubjectsPassed
          grade
          remarks
          totalCompulsorySubjects
          classVerdict
        }
        classPosition
      }
    }
  }
}
`;

interface Options {
  classLevelId: string;
  termId: string;
  paginationArgs: { page: number; pageSize: number };
  search?: string|null;
  positionOrder?: "ASC" | "DESC" | null
}

const useTeacherGetClassLevelResult = ({ classLevelId, termId, paginationArgs, search, positionOrder}: Options) => {
  
  const { data, loading, error, refetch } = useQuery<TeacherGetClassLevelResultResponse>(TEACHER_GET_CLASS_LEVEL_RESULT, {
    variables: {
      classLevelId,
      termId,
      filter: {
        search,
        positionOrder,
      },
      paginationArgs,
    },
    skip: !classLevelId || !termId,
  });

  console.log(data?.teacher_getClassLevelResults?.data)

  return {
    loading,
    refetch,
    error,
    data: data?.teacher_getClassLevelResults?.data,
    message: data?.teacher_getClassLevelResults.message,
    status: data?.teacher_getClassLevelResults.status,
  };
};

export default useTeacherGetClassLevelResult;

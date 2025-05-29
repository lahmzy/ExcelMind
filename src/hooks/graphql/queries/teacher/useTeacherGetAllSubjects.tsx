import { gql, useQuery } from "@apollo/client";

interface Assessment {
  count: number;
  type: string;
}

interface Subject {
  code: string | null;
  description: string | null;
  id: string;
  isCompulsory: boolean;
  passMark: number;
  subjectName: string;
  studentEnrolled: string;
  assessments: Assessment[];
}

interface TeacherGetAllSubjectsData {
  message: string;
  status: string;
  data: Subject[];
}

export interface TeacherGetAllSubjectsResponse {
  teacher_getAllSubjects: TeacherGetAllSubjectsData;
}

interface SubjectFiltersInput {
  classLevelId: string;
  teacherId?: string;
}

const GET_TEACHER_ALL_SUBJECTS = gql`
  query Teacher_getAllSubjects($filters: SubjectFiltersInput) {
    teacher_getAllSubjects(filters: $filters) {
      message
      status
      data {
        code
        description
        id
        isCompulsory
        passMark
        subjectName
        studentEnrolled
        assessments {
          count
          type
        }
      }
    }
  }
`;

export function useTeacherGetAllSubjects(classLevelId: string) {
  const { data, loading, error, refetch } = useQuery<TeacherGetAllSubjectsResponse>(
    GET_TEACHER_ALL_SUBJECTS,
    {
      variables: {
        filters: {
          classLevelId,
        },
      },
      skip: !classLevelId,
      fetchPolicy: 'network-only', // Force network request instead of using cache
      nextFetchPolicy: 'cache-first', // Use cache for subsequent requests in the same component
    }
  );

  return {
    subjects: data?.teacher_getAllSubjects?.data || [],
    message: data?.teacher_getAllSubjects?.message,
    status: data?.teacher_getAllSubjects?.status,
    isLoading: loading,
    error,
    refetch,
  };
}

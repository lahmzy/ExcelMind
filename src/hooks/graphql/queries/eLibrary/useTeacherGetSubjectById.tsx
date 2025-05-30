import { gql, useQuery } from '@apollo/client';

// Response data shape for the subject
export interface SubjectByIdData {
  id: string;
  isEligibleForVirtualClassroom: boolean;
  isCompulsory: boolean;
  subjectName: string;
}

// GraphQL response type
interface TeacherGetSubjectByIdResponse {
  teacher_getSubjectById: {
    message: string;
    status: string;
    data: SubjectByIdData | null;
  };
}

// Variables type
interface TeacherGetSubjectByIdVars {
  teacherGetSubjectByIdId: string;
}

// GraphQL query
export const TEACHER_GET_SUBJECT_BY_ID = gql`
  query Teacher_getSubjectById($teacherGetSubjectByIdId: String!) {
    teacher_getSubjectById(id: $teacherGetSubjectByIdId) {
      message
      status
      data {
        id
        isEligibleForVirtualClassroom
        isCompulsory
        subjectName
      }
    }
  }
`;

// Custom hook
const useTeacherGetSubjectById = (id: string) => {
  const { data, loading, error, refetch } = useQuery<
    TeacherGetSubjectByIdResponse,
    TeacherGetSubjectByIdVars
  >(TEACHER_GET_SUBJECT_BY_ID, {
    variables: { teacherGetSubjectByIdId: id },
    fetchPolicy: 'cache-and-network',
  });

  return {
    loading,
    error,
    refetch,
    subject: data?.teacher_getSubjectById.data ?? null,
    message: data?.teacher_getSubjectById.message,
    status: data?.teacher_getSubjectById.status,
  };
};

export default useTeacherGetSubjectById;

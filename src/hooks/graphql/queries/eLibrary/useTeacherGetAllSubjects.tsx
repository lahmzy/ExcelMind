import { gql, useQuery } from '@apollo/client';

// Types for the "applicableClasses" field
export interface ApplicableClassType {
  classArmName: string;
  className: string;
}

// Type for each Subject
export interface SubjectType {
  id: string;
  subjectName: string;
  applicableClasses: ApplicableClassType[];
  isCompulsory: boolean;
}

// Shape of the GraphQL response
interface TeacherGetAllSubjectsResponse {
  teacher_getAllSubjects: {
    data: SubjectType[];
    message: string;
    status: string;
  };
}

// The GraphQL query
export const TEACHER_GET_ALL_SUBJECTS = gql`
  query Teacher_getAllSubjects {
    teacher_getAllSubjects {
      data {
        id
        subjectName
        applicableClasses {
          classArmName
          className
        }
        isCompulsory
      }
      message
      status
    }
  }
`;

// Custom React hook
const useTeacherGetAllSubjects = () => {
  const { data, loading, error, refetch } = useQuery<TeacherGetAllSubjectsResponse>(
    TEACHER_GET_ALL_SUBJECTS
  );

  return {
    loading,
    error,
    refetch,
    data: data?.teacher_getAllSubjects?.data ?? [],
    message: data?.teacher_getAllSubjects?.message,
    status: data?.teacher_getAllSubjects?.status,
  };
};

export default useTeacherGetAllSubjects;

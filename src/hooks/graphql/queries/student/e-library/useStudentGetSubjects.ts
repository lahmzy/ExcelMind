import { gql, useQuery } from '@apollo/client';

// Types for the "applicableClasses" field
export interface ApplicableClassType {
  classArmName: string;
  className: string;
  id: string;
}

// Types for the "teachers" field
export interface TeacherType {
  email: string;
  fullName: string;
  id: string;
}

// Type for each Subject
export interface SubjectType {
  id: string;
  subjectName: string;
  teachers: TeacherType[];
  applicableClasses: ApplicableClassType[];
}

// Shape of the GraphQL response
interface StudentGetSubjectsResponse {
  student_getSubjects: {
    message: string;
    status: string;
    data: SubjectType[];
  };
}

// The GraphQL query
export const STUDENT_GET_SUBJECTS = gql`
  query Student_getSubjects($classLevelId: String!) {
    student_getSubjects(classLevelId: $classLevelId) {
      data {
        applicableClasses {
          classArmName
          className
          id
        }
        code
        description
        id
        isCompulsory
        passMark
        subjectName
        teachers {
          email
          fullName
          id
        }
      }
      message
      status
    }
  }
`;

// Custom React hook
const useStudentGetSubjects = (classLevelId: string) => {
  const { data, loading, error, refetch } = useQuery<StudentGetSubjectsResponse>(STUDENT_GET_SUBJECTS, {
    variables: { classLevelId },
  });

  return {
    loading,
    error,
    refetch,
    data: data?.student_getSubjects?.data ?? [],
    message: data?.student_getSubjects?.message,
    status: data?.student_getSubjects?.status,
  };
};

export default useStudentGetSubjects;

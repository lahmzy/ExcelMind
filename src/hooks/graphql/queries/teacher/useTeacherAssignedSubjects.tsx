import { gql, useQuery } from "@apollo/client";

interface Subject {
  assignedClassLevels: string;
  assignedClassNames: string;
  code: string;
  description: string;
  id: string;
  isCompulsory: boolean;
  passMark: string;
  subjectName: string;
}

interface IResponseData {
  data: Subject[];
  message: string;
  status: string;
}

interface Response {
  teacher_getAssignedSubjects: IResponseData;
}

const GET_TEACHER_ASSIGNED_SUBJECTS = gql`
  query Teacher_getAssignedSubjects {
    teacher_getAssignedSubjects {
      data {
        assignedClassLevels
        assignedClassNames
        code
        description
        id
        isCompulsory
        passMark
        subjectName
      }
      message
      status
    }
  }
`;

export const useTeacherAssignedSubjects = (filters?: { classLevelId?: string; subjectId?: string }) => {
  const { data, loading, error, refetch } = useQuery<Response>(GET_TEACHER_ASSIGNED_SUBJECTS, {
    variables: {
      filters,
    },
  });

  return {
    subjects: data?.teacher_getAssignedSubjects?.data || [],
    message: data?.teacher_getAssignedSubjects?.message || "",
    status: data?.teacher_getAssignedSubjects?.status || "",
    isLoading: loading,
    refetch,
    error,
  };
};

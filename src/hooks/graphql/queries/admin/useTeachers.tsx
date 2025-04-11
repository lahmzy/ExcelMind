import { gql, useQuery } from "@apollo/client";

export interface Teacher {
  assignedClasses: {
    classArmName: string;
    className: string;
    id: string;
  }[];
  avatarUrl: string;
  classTeacherFor: {
    classArmName: string;
    className: string;
    id: string;
  }[];
  firstName: string;
  fullName: string;
  id: string;
  lastName: string;
  subjects: {
    id: string;
    name: string;
  }[];
}

interface ResponseData {
  data: Teacher[];
  message: string;
  status: string;
}

interface Response {
  admin_getTeachers: ResponseData;
}

export const GET_TEACHERS = gql`
  query Admin_getTeachers($filters: TeacherFilterInput) {
    admin_getTeachers(filters: $filters) {
      data {
        assignedClasses {
          classArmName
          className
          id
        }
        avatarUrl
        classTeacherFor {
          classArmName
          className
          id
        }
        firstName
        fullName
        id
        lastName
        subjects {
          id
          name
        }
      }
      message
      status
    }
  }
`;

export const useTeachers = (filters?: { classLevelIds?: string[]; subjectIds?: string[] }) => {
  const { data, loading, error, refetch } = useQuery<Response>(GET_TEACHERS, {
    variables: {
      filters,
    },
  });

  return {
    data: data?.admin_getTeachers?.data ?? [],
    message: data?.admin_getTeachers?.message,
    status: data?.admin_getTeachers?.status,
    isLoading: loading,
    error,
    refetch,
  };
};

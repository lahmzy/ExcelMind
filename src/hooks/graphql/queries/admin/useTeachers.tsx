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

interface SharedTeachersResponse {
  shared_getTeachers: {
    data:Teacher[],
    message: string,
    status: string;
  }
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

export const GET_SHARED_TEACHERS = gql`
  query Shared_getTeachers($filters: TeacherFilterInput) {
    shared_getTeachers(filters: $filters) {
      data {
        avatarUrl
        firstName
        fullName
        id
        lastName
      }
      message
      status
    }
  }

`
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

export const useSharedTeachers = (filters?: { classLevelIds?: string[]; subjectIds?: string[] }) => {
  const { data, loading, error, refetch } = useQuery<SharedTeachersResponse>(GET_SHARED_TEACHERS, {
    variables: {
      filters,
    },
  });

  return {
    data: data?.shared_getTeachers?.data ?? [],
    message: data?.shared_getTeachers?.message,
    status: data?.shared_getTeachers?.status,
    isLoading: loading,
    error,
    refetch,
  };
};
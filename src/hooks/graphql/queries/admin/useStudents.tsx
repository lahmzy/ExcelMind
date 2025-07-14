import useUserInfo from "@/hooks/useUserInfo";
import { gql, useQuery } from "@apollo/client";

export interface Student {
  avatarUrl: string;
  classLevel: {
    className: string;
    classArmName: string;
    id: string;
  };
  id: string;
  firstName: string;
  fullName: string;
  lastName: string;
}

interface StudentsResponse {
  data: Student[];
  message: string;
  status: string;
}

interface GetSchoolEventsResponse {
  admin_getStudents: StudentsResponse;
}

interface Shared_getStudentsResponse{
  shared_getStudents: {
    data: Student[];
    message: string;
    status: string;
  }
}

export const GET_STUDENTS = gql`
  query Admin_getStudents($filters: StudentFilterInput) {
    admin_getStudents(filters: $filters) {
      data {
        avatarUrl
        classLevel {
          classArmName
          className
          id
        }
        firstName
        fullName
        id
        lastName
      }
      message
      status
    }
  }
`;


export const GET_SHARED_STUDENTS = gql`
  query Shared_getStudents($filters: StudentFilterInput) {
    shared_getStudents(filters: $filters) {
      data {
        avatarUrl
        classLevel {
          classArmName
          className
          displayName
          id
        }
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


export function useStudents(options?: { classLevelIds: string[] }) {
  const user = useUserInfo();
  const { data, loading, error, refetch } = useQuery<GetSchoolEventsResponse>(GET_STUDENTS, {
    variables: {
      filters: {
        classLevelIds: options?.classLevelIds || [],
      },
    },
    skip: user?.role !== "owner" && user?.role !== "admin",
  });

  return {
    loading,
    refetch,
    error,
    data: data?.admin_getStudents.data ?? [],
    message: data?.admin_getStudents.message,
    status: data?.admin_getStudents.status,
  };
}

export function useSharedStudents (options?: { classLevelIds: string[] }) {
  const user = useUserInfo();
  const { data, loading, error, refetch } = useQuery<Shared_getStudentsResponse>(GET_SHARED_STUDENTS,  {
    variables: {
      filters: {
        classLevelIds: options?.classLevelIds || [],
      },
    },
  });
  return {
    loading,
    refetch,
    error,
    data: data?.shared_getStudents.data ?? [],
    message: data?.shared_getStudents.message,
    status: data?.shared_getStudents.status,
  }
}

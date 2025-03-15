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

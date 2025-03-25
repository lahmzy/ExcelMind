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

interface GetTeacherStudentsResponse {
  teacher_getStudents: StudentsResponse;
}

export const GET_STUDENTS = gql`
  query Teacher_getStudents($filters: StudentFilterInput) {
    teacher_getStudents(filters: $filters) {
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

export function useTeacherStudents(classIds?:string[]) {
// passIn an array
  
  const user = useUserInfo();
  const { data, loading, error, refetch } = useQuery<GetTeacherStudentsResponse>(GET_STUDENTS, {
    skip: user?.role !== "teacher",
    variables:{
      filters:{
        classLevelIds:classIds
      }
    }
  });

  return {
    loading,
    refetch,
    error,
    data: data?.teacher_getStudents.data ?? [],
    message: data?.teacher_getStudents.message,
    status: data?.teacher_getStudents.status,
  };
}

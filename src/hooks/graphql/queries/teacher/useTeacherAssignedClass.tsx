import useUserInfo from "@/hooks/useUserInfo";
import { gql, useQuery } from "@apollo/client";

interface AssignedClasses {
  classArms: { classArmName: string; id: string }[];
  className: string;
  id: string;
}

interface ClassTeacherFor {
  classArms: { classArmName: string; id: string }[];
  className: string;
  id: string;
}

interface GetTeacherAssignedClass {
  assignedClasses: AssignedClasses[];
  classTeacherFor: ClassTeacherFor[];
  message: string;
  status: string;
}

export interface GetTeacherAssignedClassResponse {
  teacher_getTeachersAssignedClass: GetTeacherAssignedClass;
}

const GET_TEACHER_ASSIGNED_CLASS = gql`
  query Teacher_getTeachersAssignedClass {
    teacher_getTeachersAssignedClass {
      assignedClasses {
        classArms {
          classArmName
          id
        }
        className
        id
      }
      classTeacherFor {
        className
        id
        classArms {
          classArmName
          id
        }
      }
      message
      status
    }
  }
`;

export function useTeacherAssignedClass() {
  // const user = useUserInfo();
  const { data, loading, error, refetch } = useQuery<GetTeacherAssignedClassResponse>(
    GET_TEACHER_ASSIGNED_CLASS,
    {
      fetchPolicy: 'network-only', // Force network request instead of using cache
      nextFetchPolicy: 'cache-first', // Use cache for subsequent requests in the same component
    }
  );

  return {
    classTeacherFor: data?.teacher_getTeachersAssignedClass?.classTeacherFor || [],
    classArms: data?.teacher_getTeachersAssignedClass?.assignedClasses || [],
    message: data?.teacher_getTeachersAssignedClass?.message,
    status: data?.teacher_getTeachersAssignedClass?.status,
    isLoading: loading,
    error,
    refetch,
  };
}

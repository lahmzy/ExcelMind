import useUserInfo from "@/hooks/useUserInfo";
import { gql, useQuery } from "@apollo/client";

interface ClassArm {
  id: string;
  classArmName: string;
}

export interface ClassLevel {
  classArms: ClassArm[];
  className: string;
  id: string;
}

interface ClassLevelsResponse {
  data: ClassLevel[];
  message: string;
  status: string;
}

interface GetClassLevelsResponse {
  teacher_getClassLevels: ClassLevelsResponse;
}

export const GET_TEACHER_CLASS_LEVELS = gql`
  query Teacher_getClassLevels {
    teacher_getClassLevels {
      data {
        classArms {
          classArmName
          id
        }
        className
        id
      }
      message
      status
    }
  }
`;

export function useTeacherClassLevels() {
  const user = useUserInfo();

  const { data, loading, error, refetch } = useQuery<GetClassLevelsResponse>(GET_TEACHER_CLASS_LEVELS, {
    skip: user?.role !== "teacher",
  });

  return {
    classLevels: data?.teacher_getClassLevels.data ?? [],
    message: data?.teacher_getClassLevels.message,
    status: data?.teacher_getClassLevels.status,
    isLoading: loading,
    error,
    refetch,
  };
}

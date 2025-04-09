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
  getClassLevels: ClassLevelsResponse;
}

export const GET_CLASS_LEVELS = gql`
  query GetClassLevels {
    getClassLevels {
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

export function useClassLevels() {
  // const user = useUserInfo();

  const { data, loading, error, refetch } = useQuery<GetClassLevelsResponse>(GET_CLASS_LEVELS, {
    // skip: user?.role !== "owner" && user?.role !== "admin",
  });

  return {
    classLevels: data?.getClassLevels.data ?? [],
    message: data?.getClassLevels.message,
    status: data?.getClassLevels.status,
    isLoading: loading,
    error,
    refetch,
  };
}

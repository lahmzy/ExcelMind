import { gql, useQuery } from "@apollo/client";

export interface Parent {
  avatarUrl: string;
  firstName: string;
  fullName: string;
  id: string;
  lastName: string;
}

interface ParentResponse {
  data: Parent[];
  message: string;
  status: string;
}

interface GetAdminParentsResponse {
  admin_getParents: ParentResponse;
}

export const GET_ADMIN_PARENTS = gql`
  query AdminGetParents {
    admin_getParents {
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
`;

export function useAdminParents() {
  const { data, loading, error, refetch } = useQuery<GetAdminParentsResponse>(GET_ADMIN_PARENTS);

  return {
    loading,
    refetch,
    error,
    data: data?.admin_getParents.data ?? [],
    message: data?.admin_getParents.message,
    status: data?.admin_getParents.status,
  };
}
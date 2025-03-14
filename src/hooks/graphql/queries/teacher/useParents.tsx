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

interface GetParentsResponse {
  getParents: ParentResponse;
}

export const GET_PARENTS = gql`
  query GetParents {
    getParents {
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
export function useParents() {
  const { data, loading, error, refetch } = useQuery<GetParentsResponse>(GET_PARENTS);

  return {
    loading,
    refetch,
    error,
    data: data?.getParents.data ?? [],
    message: data?.getParents.message,
    status: data?.getParents.status,
  };
}

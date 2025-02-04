import { gql, useQuery } from "@apollo/client";

export interface User {
  avatarUrl: string | null;
  email: string;
  firstName: string;
  isAccountVerified: boolean;
  lastName: string;
  organizationId: string;
  role: string;
  schoolName: string;
  userId: string;
}

export interface GetCurrentUserResponse {
  getCurrentUser: User;
}

export const GET_CURRENT_USER = gql`
  query GetCurrentUser {
    getCurrentUser {
      avatarUrl
      email
      firstName
      isAccountVerified
      lastName
      organizationId
      role
      schoolName
      userId
    }
  }
`;

export function useCurrentUser() {
  const { data, loading, error, refetch } = useQuery<GetCurrentUserResponse>(GET_CURRENT_USER);

  return {
    user: data?.getCurrentUser,
    isLoading: loading,
    error,
    refetch,
  };
}

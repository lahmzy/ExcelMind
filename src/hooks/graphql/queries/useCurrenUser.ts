import { gql, useQuery } from "@apollo/client";

export interface User {
  avatarUrl: string | null;
  country: string;
  domain: string | null;
  email: string;
  firstName: string;
  isAccountVerified: boolean;
  lastName: string;
  organizationId: string;
  role: string;
  schoolName: string;
  state: string;
  userId: string;
  classLevelId?: string
}

export interface GetCurrentUserResponse {
  getCurrentUser: User;
}

export const GET_CURRENT_USER = gql`
  query GetCurrentUser {
    getCurrentUser {
     classLevelId
      avatarUrl
      country
      domain
      email
      firstName
      isAccountVerified
      lastName
      organizationId
      role
      schoolName
      state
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

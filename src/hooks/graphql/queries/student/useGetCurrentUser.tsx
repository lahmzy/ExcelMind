import { gql,useQuery } from "@apollo/client";


interface AuthUser{
    avatarUrl: string;
    classLevelId: string;
    country: string;
    domain: string;
    email: string;
    firstName: string;
    hasPasswordChanged: boolean;
    isAccountVerified: boolean;
    lastName: string;
    organizationId: string;
    role: string;
    schoolName: string;
    state: string;
    userId: string;
}


interface GetCurrentUserResponse {
    getCurrentUser: AuthUser
}

const GET_CURRENT_USER = gql`
 query GetCurrentUser {
  getCurrentUser {
    avatarUrl
    classLevelId
    country
    domain
    email
    firstName
    hasPasswordChanged
    isAccountVerified
    lastName
    organizationId
    role
    schoolName
    state
    userId
  }
}
`

const useGetCurrentUser = () => {
 const { data, loading, error, refetch } = useQuery<GetCurrentUserResponse>(GET_CURRENT_USER, {});
 
       return {
         loading,
         refetch,
         error,
         data: data?.getCurrentUser ,
       };
}

export default useGetCurrentUser

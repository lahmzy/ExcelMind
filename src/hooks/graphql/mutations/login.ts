import { gql } from "@apollo/client";

export const LOGIN = gql`
  mutation Login($loginInput: LoginInput!) {
    login(loginInput: $loginInput) {
      data {
        accessToken
        user {
          hasPasswordChanged
          firstName
          email
          domain
          country
          avatarUrl
          isAccountVerified
          lastName
          organizationId
          role
          schoolName
          state
          userId
        }
      }
      message
      status
    }
  }
`;

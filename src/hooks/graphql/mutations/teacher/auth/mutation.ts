import { gql } from "@apollo/client";

export const TEACHER_LOGIN = gql`
  mutation Login($loginInput: LoginInput!) {
    login(loginInput: $loginInput) {
      data {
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
        accessToken
      }
      message
      status
    }
  }
`;

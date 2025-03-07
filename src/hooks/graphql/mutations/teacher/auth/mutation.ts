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

export const TEACHER_CHANGE_PASSWORD = gql`
  mutation ChangePassword($changePasswordInput: ChangePasswordInput!) {
    changePassword(changePasswordInput: $changePasswordInput) {
      message
      status
    }
  }
`;

export const TEACHER_RESET_PASSWORD_REQUEST = gql`
  mutation ResetPasswordRequest($resetPasswordInput: OTPRequestInput!) {
    resetPasswordRequest(resetPasswordInput: $resetPasswordInput) {
      status
      message
    }
  }
`;

export const TEACHER_RESET_PASSWORD = gql`
  mutation ResetPasswordRequest($updatePasswordInput: UpdatePasswordInput!) {
    updatePassword(updatePasswordInput: $updatePasswordInput) {
      message
      status
    }
  }
`;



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
        refreshToken
        lastLogin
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

export const UPDATE_TEACHER_PASSWORD = gql`
  mutation UpdatePassword($updatePasswordInput: UpdatePasswordInput!) {
    updatePassword(updatePasswordInput: $updatePasswordInput) {
      message
      status
    }
  }
`;

export const RESEND_ORG_USER_VERIFICATION_OTP = gql`
 mutation ResendOrgUserVerificationOtp($resendOtpInput: OTPRequestInput!) {
  resendOrgUserVerificationOtp(resendOtpInput: $resendOtpInput) {
    message
    status
  }
}
`;

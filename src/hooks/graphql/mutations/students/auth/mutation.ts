import { gql } from "@apollo/client";

export const STUDENT_LOGIN = gql`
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
export const STUDENT_CHANGE_PASSWORD = gql`
  mutation ChangePassword($changePasswordInput: ChangePasswordInput!) {
    changePassword(changePasswordInput: $changePasswordInput) {
      message
      status
    }
  }
`;

export const VERIFY_ORG_USER_OTP = gql`
  mutation Mutation($otpInput: OtpInput!) {
    verifyOrgUserOtp(otpInput: $otpInput) {
      data {
        domainUrl
      }
      message
      status
    }
  }
`;

export const RESEND_ORG_USER_VERIFICATION_OTP = gql`
  mutation ResendOrgOwnerVerificationOtp($resendOtpInput: OTPRequestInput!) {
    resendOrgOwnerVerificationOtp(resendOtpInput: $resendOtpInput) {
      message
      status
    }
  }
`;

export const RESET_PASSWORD_REQUEST = gql`
  mutation ResetPasswordRequest($updatePasswordInput: UpdatePasswordInput!) {
    updatePassword(updatePasswordInput: $updatePasswordInput) {
      message
      status
    }
  }
`;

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

export const UPDATE_PASSWORD = gql`
  mutation UpdatePassword($updatePasswordInput: UpdatePasswordInput!) {
    updatePassword(updatePasswordInput: $updatePasswordInput) {
      message
      status
    }
  }
`;

export const RESET_PASSWORD_REQUEST = gql`
  mutation ResetPasswordRequest($resetPasswordInput: OTPRequestInput!) {
    resetPasswordRequest(resetPasswordInput: $resetPasswordInput) {
      status
      message
    }
  }
`;

export const CREATE_ORGANIZATION = gql`
  mutation CreateOrganization($createOrganizationInput: CreateOrganizationInput!) {
    createOrganization(createOrganizationInput: $createOrganizationInput) {
      status
      message
    }
  }
`;

export const VERIFY_ORG_OWNER_OTP = gql`
  mutation VerifyOrgOwnerOtp($otpInput: OtpInput!) {
    verifyOrgOwnerOtp(otpInput: $otpInput) {
      message
      status
      data {
        domainUrl
      }
    }
  }
`;

export const RESEND_ORG_OWNER_VERIFICATION_OTP = gql`
  mutation ResendOrgOwnerVerificationOtp($resendOtpInput: OTPRequestInput!) {
    resendOrgOwnerVerificationOtp(resendOtpInput: $resendOtpInput) {
      message
      status
    }
  }
`;
export const CREATE_EVENT = gql`
  mutation CreateEvent($createEventInput: CreateEventInput!) {
    createEvent(createEventInput: $createEventInput) {
      message
      status
    }
  }
`;

export const ADMIN_CHANGE_PASSWORD = gql `
  mutation Admin_changePassword($changePasswordInput: AdminChangePasswordInput!) {
  admin_changePassword(changePasswordInput: $changePasswordInput) {
    message
    status
  }
}
`

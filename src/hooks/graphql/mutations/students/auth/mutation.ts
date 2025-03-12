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
  mutation VerifyOrgUserOtp($otpInput: OtpInput!) {
    verifyOrgUserOtp(otpInput: $otpInput) {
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

export const MARK_ALL_AS_READ = gql`
  mutation Student_markAllAnnouncementsAsRead($announcementIds: [String!]) {
    student_markAllAnnouncementsAsRead(announcementIds: $announcementIds) {
      message
      status
    }
  }
`;
export const MARK_ONE_AS_READ = gql`
  mutation Student_markAnnouncementAsRead($announcementId: String!) {
    student_markAnnouncementAsRead(announcementId: $announcementId) {
      message
      status
    }
  }
`;

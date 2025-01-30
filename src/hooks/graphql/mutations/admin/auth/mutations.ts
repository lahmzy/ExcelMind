import { gql } from "@apollo/client";

export const CREATE_ORGANIZATION = gql`
  mutation CreateOrganization(
    $createOrganizationInput: CreateOrganizationInput!
  ) {
    createOrganization(createOrganizationInput: $createOrganizationInput) {
      status
      message
    }
  }
`;

export const VERIFY_OTP = gql`
  mutation VerifyOtp($otpInput: OtpInput!) {
    verifyOtp(otpInput: $otpInput) {
      message
      status
    }
  }
`;

export const RESEND_VERIFICATION_OTP = gql`
  mutation ResendVerificationOtp($resendOtpInput: ResendOTPInput!) {
    resendVerificationOtp(resendOtpInput: $resendOtpInput) {
      message
      status
    }
  }
`;

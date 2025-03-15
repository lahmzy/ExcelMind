import { gql } from "@apollo/client";

export const PARENT_CHANGE_PASSWORD = gql`
  mutation ChangePassword($changePasswordInput: ChangePasswordInput!) {
    changePassword(changePasswordInput: $changePasswordInput) {
      message
      status
    }
  }
`;

export const PARENT_UPDATE_PASSWORD = gql`
 mutation UpdatePassword($updatePasswordInput: UpdatePasswordInput!) {
  updatePassword(updatePasswordInput: $updatePasswordInput) {
    message
    status
  }
}
`;

export const PARENT_RESET_PASSWORD_REQUEST = gql`
  mutation ResetPasswordRequest($resetPasswordInput: OTPRequestInput!) {
    resetPasswordRequest(resetPasswordInput: $resetPasswordInput) {
      status
      message
    }
  }
`;

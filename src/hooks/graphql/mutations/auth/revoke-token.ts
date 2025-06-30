import { gql } from "@apollo/client";

export const REVOKE_REFRESH_TOKEN = gql`
  mutation RevokeRefreshToken($refreshToken: String!) {
    revokeRefreshToken(refreshToken: $refreshToken) {
      status
      message
    }
  }
`;
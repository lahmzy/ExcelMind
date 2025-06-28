import { gql } from "@apollo/client";

export const REFRESH_TOKENS = gql`
  mutation RefreshTokens($refreshToken: String!) {
    refreshTokens(refreshToken: $refreshToken) {
      status
      message
      data {
        accessToken
        refreshToken
      }
    }
  }
`;
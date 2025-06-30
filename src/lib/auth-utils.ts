import { ApolloClient, NormalizedCacheObject } from "@apollo/client";
import { getCookie, setCookie, deleteCookie } from "cookies-next";
import { ACCESS_TOKEN_KEYWORD, REFRESH_TOKEN_KEYWORD } from "./constant";
import { REFRESH_TOKENS } from "@/hooks/graphql/mutations/auth/refresh-token";
import { REVOKE_REFRESH_TOKEN } from "@/hooks/graphql/mutations/auth/revoke-token";

interface RefreshTokenResponse {
  refreshTokens: {
    status: string;
    message: string;
    data: {
      accessToken: string;
      refreshToken: string;
    };
  };
}

interface RevokeTokenResponse {
  revokeRefreshToken: {
    status: string;
    message: string;
  };
}

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: any) => void;
}> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else {
      resolve(token!);
    }
  });
  
  failedQueue = [];
};

export const refreshAccessToken = async (
  client: ApolloClient<NormalizedCacheObject>
): Promise<string | null> => {
  const refreshToken = getCookie(REFRESH_TOKEN_KEYWORD);
  
  if (!refreshToken || typeof refreshToken !== 'string') {
    return null;
  }

  if (isRefreshing) {
    return new Promise((resolve, reject) => {
      failedQueue.push({ resolve, reject });
    });
  }

  isRefreshing = true;

  try {
    const { data } = await client.mutate<RefreshTokenResponse>({
      mutation: REFRESH_TOKENS,
      variables: { refreshToken },
      errorPolicy: 'all',
    });

    if (data?.refreshTokens?.data?.accessToken) {
      const { accessToken, refreshToken: newRefreshToken } = data.refreshTokens.data;
      
      setCookie(ACCESS_TOKEN_KEYWORD, accessToken);
      setCookie(REFRESH_TOKEN_KEYWORD, newRefreshToken);
      
      processQueue(null, accessToken);
      return accessToken;
    } else {
      throw new Error(data?.refreshTokens?.message || 'Failed to refresh token');
    }
  } catch (error) {
    processQueue(error, null);
    
    deleteCookie(ACCESS_TOKEN_KEYWORD);
    deleteCookie(REFRESH_TOKEN_KEYWORD);
    
    throw error;
  } finally {
    isRefreshing = false;
  }
};

export const revokeRefreshToken = async (
  client: ApolloClient<NormalizedCacheObject>
): Promise<void> => {
  const refreshToken = getCookie(REFRESH_TOKEN_KEYWORD);
  
  if (!refreshToken || typeof refreshToken !== 'string') {
    return;
  }

  try {
    await client.mutate<RevokeTokenResponse>({
      mutation: REVOKE_REFRESH_TOKEN,
      variables: { refreshToken },
      errorPolicy: 'all',
    });
  } catch (error) {
    console.warn('Failed to revoke refresh token:', error);
  }
};

export const isTokenExpiring = (): boolean => {
  const token = getCookie(ACCESS_TOKEN_KEYWORD);
  if (!token || typeof token !== 'string') return true;

  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const currentTime = Math.floor(Date.now() / 1000);
    const timeUntilExpiry = payload.exp - currentTime;
    
    return timeUntilExpiry < 300;
  } catch {
    return true;
  }
};

export const startTokenRefreshTimer = (
  client: ApolloClient<NormalizedCacheObject>
): void => {
  const checkAndRefresh = async () => {
    const refreshToken = getCookie(REFRESH_TOKEN_KEYWORD);
    if (isTokenExpiring() && refreshToken && typeof refreshToken === 'string') {
      try {
        await refreshAccessToken(client);
      } catch (error) {
        console.warn('Background token refresh failed:', error);
      }
    }
  };

  setInterval(checkAndRefresh, 60000);
};
import * as SecureStore from 'expo-secure-store';

import {
  ACCESS_TOKEN_STORAGE_KEY,
  REFRESH_TOKEN_STORAGE_KEY,
} from '@/utils/common';

let cachedAccessToken: string | null | undefined;

export function resetAccessTokenCache(): void {
  cachedAccessToken = undefined;
}

export async function getAccessToken(): Promise<string | null> {
  if (cachedAccessToken !== undefined) {
    return cachedAccessToken;
  }

  const accessToken = await SecureStore.getItemAsync(ACCESS_TOKEN_STORAGE_KEY);
  cachedAccessToken = accessToken;
  return accessToken;
}

export type AuthTokens = {
  accessToken: string;
  refreshToken?: string | null;
};

export async function saveAuthTokens(tokens: AuthTokens): Promise<void> {
  cachedAccessToken = tokens.accessToken;
  await SecureStore.setItemAsync(ACCESS_TOKEN_STORAGE_KEY, tokens.accessToken);
  if (tokens.refreshToken) {
    await SecureStore.setItemAsync(
      REFRESH_TOKEN_STORAGE_KEY,
      tokens.refreshToken,
    );
  } else {
    await SecureStore.deleteItemAsync(REFRESH_TOKEN_STORAGE_KEY);
  }
}

export async function getAuthTokens(): Promise<{
  accessToken: string | null;
  refreshToken?: string | null;
}> {
  const [accessToken, refreshToken] = await Promise.all([
    SecureStore.getItemAsync(ACCESS_TOKEN_STORAGE_KEY),
    SecureStore.getItemAsync(REFRESH_TOKEN_STORAGE_KEY),
  ]);

  cachedAccessToken = accessToken;

  return {
    accessToken,
    refreshToken,
  };
}

export async function deleteAuthTokens(): Promise<void> {
  cachedAccessToken = null;
  await Promise.all([
    SecureStore.deleteItemAsync(ACCESS_TOKEN_STORAGE_KEY),
    SecureStore.deleteItemAsync(REFRESH_TOKEN_STORAGE_KEY),
  ]);
}

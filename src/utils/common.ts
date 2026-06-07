const createStorageKey = (keyString: string) => {
  const prefix = process.env.EXPO_PUBLIC_ENV_NAME ?? 'app';
  return `${prefix}.${keyString}`;
};

export const ACCESS_TOKEN_STORAGE_KEY = createStorageKey('auth.accessToken');
export const REFRESH_TOKEN_STORAGE_KEY = createStorageKey('auth.refreshToken');

export const TOKEN_EXPIRED_SUB_CODES = ['token_expired', 'unauthorized'];

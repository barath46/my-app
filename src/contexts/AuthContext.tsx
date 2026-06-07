import { useApolloClient, useMutation } from '@apollo/client/react';
import { gql } from 'graphql-tag';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { deleteAuthTokens, getAuthTokens, saveAuthTokens } from '@/utils/auth';

// TODO: Replace with your app's login mutation and generated types.
const LOGIN = gql`
  mutation Login($email: String!, $password: String!) {
    login(input: { email: $email, password: $password }) {
      accessToken
      refreshToken
    }
  }
`;

type LoginMutationData = {
  login?: {
    accessToken?: string | null;
    refreshToken?: string | null;
  } | null;
};

type LoginMutationVariables = {
  email: string;
  password: string;
};

export enum AuthStatus {
  Initial = 'initial',
  Authenticated = 'authenticated',
  Unauthenticated = 'unauthenticated',
}

function useAuthContextValue() {
  const [status, setStatus] = useState<AuthStatus>(AuthStatus.Initial);
  const apolloClient = useApolloClient();

  const [loginMutation, { loading: isLoggingIn }] = useMutation(LOGIN);

  useEffect(() => {
    let isMounted = true;

    const hydrateAuthFromStorage = async () => {
      try {
        const { accessToken } = await getAuthTokens();
        if (!isMounted) {
          return;
        }

        if (accessToken) {
          setStatus(AuthStatus.Authenticated);
        } else {
          setStatus(AuthStatus.Unauthenticated);
        }
      } catch (error) {
        console.error(
          'AuthContext: Failed to read tokens from SecureStore',
          error,
        );
        if (!isMounted) {
          return;
        }
        setStatus(AuthStatus.Unauthenticated);
      }
    };

    void hydrateAuthFromStorage();

    return () => {
      isMounted = false;
    };
  }, []);

  const signIn = useCallback(
    async (email: string, password: string) => {
      try {
        const result = await loginMutation({ variables: { email, password } });

        const data = result.data as LoginMutationData | null | undefined;
        const accessToken = data?.login?.accessToken;
        const refreshToken = data?.login?.refreshToken;

        const isSuccess = Boolean(accessToken) && Boolean(refreshToken);
        if (isSuccess) {
          try {
            await saveAuthTokens({
              accessToken: String(accessToken),
              refreshToken: String(refreshToken),
            });
          } catch (storageError) {
            console.error(
              'AuthContext: Failed to store tokens in SecureStore',
              storageError,
            );
          }

          setStatus(AuthStatus.Authenticated);
        } else {
          setStatus(AuthStatus.Unauthenticated);
        }

        return isSuccess;
      } catch (error) {
        console.error('AuthContext: signIn failed', error);
        return false;
      }
    },
    [loginMutation],
  );

  const signOut = useCallback(async () => {
    try {
      await deleteAuthTokens();
    } catch (error) {
      console.error('AuthContext: Failed to delete tokens on logout', error);
    }

    try {
      await apolloClient.clearStore();
    } catch (error) {
      console.error(
        'AuthContext: Failed to clear Apollo cache on logout',
        error,
      );
    }

    setStatus(AuthStatus.Unauthenticated);
  }, [apolloClient]);

  return useMemo(
    () => ({
      status,
      isAuthenticated: status === AuthStatus.Authenticated,
      isLoggingIn,
      signIn,
      signOut,
    }),
    [isLoggingIn, signIn, signOut, status],
  );
}

type AuthContextValue = ReturnType<typeof useAuthContextValue>;

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const value = useAuthContextValue();

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);

  if (!value) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return value;
}

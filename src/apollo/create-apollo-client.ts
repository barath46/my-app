import { ApolloClient } from '@apollo/client/core';
import { ApolloLink } from '@apollo/client/link';
import { HttpLink } from '@apollo/client/link/http';
import { gql } from 'graphql-tag';

import { getGraphqlUrl } from '@/apollo/env';
import { createApolloErrorLink } from '@/apollo/error-link';
import {
  type RefreshAccessTokenMutation,
  type RefreshAccessTokenMutationVariables,
} from '@/generated/graphql';
import {
  deleteAuthTokens,
  getAuthTokens,
  resetAccessTokenCache,
  saveAuthTokens,
} from '@/utils/auth';

import { createAuthLink } from './auth-link';
import { createApolloCache } from './create-cache';
import { createMockLink } from './mock-link';

const REFRESH_TOKEN_MUTATION = gql`
  mutation RefreshAccessToken($input: RefreshAccessTokenInput!) {
    refreshAccessToken(input: $input) {
      accessToken
      refreshToken
    }
  }
`;

let client: ApolloClient | undefined;
let isRefreshingTokens = false;

async function refreshTokens() {
  if (isRefreshingTokens) {
    return;
  }
  isRefreshingTokens = true;
  resetAccessTokenCache();

  if (!client) {
    console.error('[Apollo] Client not initialized');
    isRefreshingTokens = false;
    return;
  }

  const { refreshToken } = await getAuthTokens();

  if (!refreshToken) {
    console.error('[Apollo] Refresh token not found');
    await deleteAuthTokens();
    isRefreshingTokens = false;
    return;
  }

  const variables: RefreshAccessTokenMutationVariables = {
    input: { refreshToken },
  };

  client
    .mutate({
      mutation: REFRESH_TOKEN_MUTATION,
      variables,
      errorPolicy: 'none',
    })
    .then((response) => {
      const data = response.data as
        | RefreshAccessTokenMutation
        | null
        | undefined;
      const newTokens = data?.refreshAccessToken;
      if (newTokens) {
        return saveAuthTokens({
          accessToken: newTokens.accessToken,
          refreshToken: newTokens.refreshToken,
        });
      }
    })
    .catch(() => {
      return deleteAuthTokens();
    })
    .finally(() => {
      isRefreshingTokens = false;
      // TODO: Trigger app restart/logout after token refresh failure.
      // Without expo-updates, navigate to the login screen here instead.
      // e.g. router.replace('/login') using expo-router
    });
}

export function createApolloClient(): ApolloClient {
  const errorLink = createApolloErrorLink({ refreshTokens });
  const authLink = createAuthLink();
  const mockLink = createMockLink();

  const httpLink = new HttpLink({
    uri: getGraphqlUrl(),
  });

  client = new ApolloClient({
    link: ApolloLink.from([errorLink, mockLink, authLink, httpLink]),
    cache: createApolloCache(),
    defaultOptions: {
      watchQuery: {
        errorPolicy: 'all',
        fetchPolicy: 'network-only',
      },
      query: {
        errorPolicy: 'all',
        fetchPolicy: 'network-only',
      },
      mutate: {
        errorPolicy: 'all',
      },
    },
  });

  return client;
}

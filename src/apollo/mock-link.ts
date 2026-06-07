import { ApolloLink, Observable } from '@apollo/client';
import type { GraphQLFormattedError } from 'graphql';

import { shouldEnableMockLink } from '@/apollo/env';

const sleep = (ms: number) => {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });
};

const getRandomDelayMs = () => {
  const minDelayMs = 100;
  const maxDelayMs = 500;
  return Math.floor(Math.random() * (maxDelayMs - minDelayMs + 1)) + minDelayMs;
};

type MockOperation = {
  operationName?: string;
  variables?: Record<string, unknown>;
};

type MockPayload = {
  data?: Record<string, unknown>;
  errors?: readonly GraphQLFormattedError[];
};

export type MockOperationHandler = (
  operation: MockOperation,
) => MockPayload | Promise<MockPayload>;

function getMockLink({
  enabled,
  handlers,
}: {
  enabled: boolean;
  handlers: Record<string, MockOperationHandler>;
}): ApolloLink {
  return new ApolloLink((operation, forward) => {
    if (!enabled) {
      return forward(operation);
    }

    const operationName = operation.operationName ?? '';
    const handler = handlers[operationName];
    if (!handler) {
      return forward(operation);
    }

    return new Observable((observer) => {
      Promise.resolve()
        .then(() => {
          return sleep(getRandomDelayMs());
        })
        .then(() => {
          return handler(operation);
        })
        .then((payload) => {
          observer.next(payload);
          observer.complete();
        })
        .catch((error: unknown) => {
          observer.error(error);
        });
    });
  });
}

export const createMockLink = () => {
  return getMockLink({
    enabled: shouldEnableMockLink(),
    handlers: {
      // TODO: Add mock handlers per operation name.
      // Example:
      // Login: () => ({
      //   data: {
      //     login: { accessToken: "mock-access-token", refreshToken: "mock-refresh-token" },
      //   },
      // }),
    },
  });
};

import { SetContextLink } from '@apollo/client/link/context';

import { getAccessToken } from '@/utils/auth';

const unauthorizedOperations: string[] = ['RefreshAccessToken'];

export const createAuthLink = () => {
  return new SetContextLink(async (prevContext, operation) => {
    const skipOperationAuth =
      operation?.operationName &&
      unauthorizedOperations.includes(operation.operationName);

    if (skipOperationAuth) {
      return prevContext;
    }

    let accessToken: string | null = null;
    try {
      accessToken = await getAccessToken();
    } catch (err) {
      console.error('[Apollo] Authentication session failed', err);
    }

    if (!accessToken) {
      return prevContext;
    }

    const existingHeaders =
      (prevContext as Record<string, unknown>).headers ?? {};

    return {
      ...prevContext,
      headers: {
        ...(existingHeaders as object),
        authorization: accessToken,
      },
    };
  });
};

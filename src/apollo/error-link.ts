import {
  CombinedGraphQLErrors,
  ServerError,
  ServerParseError,
} from '@apollo/client/errors';
import { ErrorLink } from '@apollo/client/link/error';

import { TOKEN_EXPIRED_SUB_CODES } from '@/utils/common';
import { showGlobalToast } from '@/utils/global-toast';

function getSubCode(error: unknown): string | undefined {
  if (!ServerParseError.is(error)) {
    return undefined;
  }

  try {
    const body = JSON.parse(error.bodyText) as Record<string, unknown>;
    const subCode = body?.sub_code;
    return typeof subCode === 'string' ? subCode : undefined;
  } catch {
    return undefined;
  }
}

function getErrorMessage(error: unknown): string | undefined {
  if (CombinedGraphQLErrors.is(error)) {
    return error.errors[0]?.message;
  }

  if (ServerError.is(error)) {
    try {
      const body = JSON.parse(error.bodyText) as Record<string, unknown>;
      if (typeof body?.error === 'string' && body.error.trim().length > 0) {
        return body.error;
      }
      if (typeof body?.message === 'string') {
        return body.message;
      }
    } catch {
      // ignore
    }
    return error.message;
  }

  if (ServerParseError.is(error)) {
    try {
      const body = JSON.parse(error.bodyText) as Record<string, unknown>;
      if (typeof body?.message === 'string') {
        return body.message;
      }
    } catch {
      // ignore
    }
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return undefined;
}

export function createApolloErrorLink({
  refreshTokens,
}: {
  refreshTokens: () => Promise<void>;
}): ErrorLink {
  return new ErrorLink(({ error, operation, forward }) => {
    if (!error) {
      return;
    }

    const subCode = getSubCode(error);
    const isAccessTokenExpired = subCode
      ? TOKEN_EXPIRED_SUB_CODES.includes(subCode)
      : false;

    if (isAccessTokenExpired) {
      void refreshTokens();
      return forward(operation);
    }

    const context = operation.getContext() as Record<string, unknown>;
    const skipGlobalError = Boolean(context.skipGlobalError);
    if (skipGlobalError) {
      return;
    }

    const message = getErrorMessage(error);
    if (!message) {
      return;
    }

    console.error('[Apollo] Request failed', {
      operationName: operation.operationName ?? 'unknown',
      error,
    });

    showGlobalToast({ action: 'error', description: message });
  });
}

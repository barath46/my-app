import {
  InMemoryCache,
  type FieldPolicy,
  type Reference,
} from '@apollo/client/cache';

type PaginationArgs = {
  pagination?: {
    pageNo?: number | null;
  } | null;
};

type PagingResult = {
  data: Reference[];
  paging?: {
    totalCount?: number | null;
    totalPages?: number | null;
    currentPage?: number | null;
  } | null;
};

const createReplaceMerge =
  <T>(): FieldPolicy<T>['merge'] =>
  (_existing, incoming) =>
    incoming;

const createPagingFieldPolicy = (
  keyArgs: FieldPolicy<PagingResult>['keyArgs'],
): FieldPolicy<PagingResult, PagingResult, PaginationArgs> => {
  return {
    keyArgs,
    merge(existing, incoming, options) {
      const pageNo = options.args?.pagination?.pageNo ?? 1;
      if (pageNo <= 1 || !existing) {
        return incoming;
      }

      const existingData = existing.data ?? [];
      const incomingData = incoming.data ?? [];

      const mergedById = new Map<string, Reference>();
      existingData.forEach((item) => {
        const id = options.readField<string>('id', item);
        if (id) {
          mergedById.set(id, item);
        }
      });
      incomingData.forEach((item) => {
        const id = options.readField<string>('id', item);
        if (id) {
          mergedById.set(id, item);
        }
      });

      return {
        ...incoming,
        data: Array.from(mergedById.values()),
      };
    },
  };
};

export { createPagingFieldPolicy, createReplaceMerge };

export const createApolloCache = () => {
  return new InMemoryCache({
    typePolicies: {
      Query: {
        fields: {},
      },
    },
  });
};

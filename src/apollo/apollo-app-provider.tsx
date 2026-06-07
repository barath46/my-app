import { ApolloProvider } from '@apollo/client/react';
import React, { useMemo } from 'react';

import { createApolloClient } from '@/apollo/create-apollo-client';

type ApolloAppProviderProps = {
  children: React.ReactNode;
};

export function ApolloAppProvider({ children }: ApolloAppProviderProps) {
  const client = useMemo(() => {
    return createApolloClient();
  }, []);

  return <ApolloProvider client={client}>{children}</ApolloProvider>;
}

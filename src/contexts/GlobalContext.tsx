import { gql } from 'graphql-tag';
import React, { createContext, useContext, useEffect, useMemo } from 'react';

import { useToast } from '@/components/ui/toast';
import { useAuth } from '@/contexts/AuthContext';
import { type GetCurrentUserQuery } from '@/generated/graphql';
import { setGlobalToastApi } from '@/utils/global-toast';
import { useQuery } from '@apollo/client/react';

// TODO: Replace fields with your app's actual currentUser query shape.
const GET_CURRENT_USER = gql`
  query GetCurrentUser {
    currentUser {
      id
      email
      name
    }
  }
`;

function useGlobalContextValue() {
  const { isAuthenticated } = useAuth();

  const { data, loading: isLoadingCurrentUser } = useQuery(GET_CURRENT_USER, {
    skip: !isAuthenticated,
  });

  const currentUserData = data as GetCurrentUserQuery | undefined;
  const currentUser = isAuthenticated
    ? (currentUserData?.currentUser ?? null)
    : null;

  return useMemo(
    () => ({
      currentUser,
      isLoadingCurrentUser: isAuthenticated && isLoadingCurrentUser,
    }),
    [currentUser, isAuthenticated, isLoadingCurrentUser],
  );
}

type GlobalContextValue = ReturnType<typeof useGlobalContextValue>;

const GlobalContext = createContext<GlobalContextValue | undefined>(undefined);

export function GlobalProvider({ children }: { children: React.ReactNode }) {
  const value = useGlobalContextValue();
  const toast = useToast();

  useEffect(() => {
    setGlobalToastApi(toast);

    return () => {
      setGlobalToastApi(undefined);
    };
  }, [toast]);

  return (
    <GlobalContext.Provider value={value}>{children}</GlobalContext.Provider>
  );
}

export function useGlobal() {
  const value = useContext(GlobalContext);

  if (!value) {
    throw new Error('useGlobal must be used within a GlobalProvider');
  }

  return value;
}

export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = {
  [K in keyof T]: T[K];
};
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]?: Maybe<T[SubKey]>;
};
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]: Maybe<T[SubKey]>;
};
export type MakeEmpty<
  T extends { [key: string]: unknown },
  K extends keyof T,
> = { [_ in K]?: never };
export type Incremental<T> =
  | T
  | {
      [P in keyof T]?: P extends " $fragmentName" | "__typename" ? T[P] : never;
    };

export type Scalars = {
  ID: { input: string; output: string };
  String: { input: string; output: string };
  Boolean: { input: boolean; output: boolean };
  Int: { input: number; output: number };
  Float: { input: number; output: number };
  ISO8601Date: { input: string; output: string };
  ISO8601DateTime: { input: string; output: string };
};

export type Token = {
  __typename?: "Token";
  accessToken: Scalars["String"]["output"];
  refreshToken?: Maybe<Scalars["String"]["output"]>;
};

export type RefreshAccessTokenInput = {
  clientMutationId?: InputMaybe<Scalars["String"]["input"]>;
  refreshToken: Scalars["String"]["input"];
};

export type RefreshAccessTokenMutationVariables = Exact<{
  input: RefreshAccessTokenInput;
}>;

export type RefreshAccessTokenMutation = {
  __typename?: "Mutation";
  refreshAccessToken?: {
    __typename?: "Token";
    accessToken: string;
    refreshToken?: string | null;
  } | null;
};

// TODO: Replace with real generated types once schema is available.
export type CurrentUser = {
  __typename?: "CurrentUser";
  id: Scalars["ID"]["output"];
  email: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
};

export type GetCurrentUserQueryVariables = Exact<{ [key: string]: never }>;

export type GetCurrentUserQuery = {
  __typename?: "Query";
  currentUser?: CurrentUser | null;
};

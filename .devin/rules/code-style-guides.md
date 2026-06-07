---
trigger: always_on
---

# Code Style Guides (Basic)

## Formatting

- **Run formatter**
  - Use Prettier for all JS/TS/JSON/MD changes.
- **Follow lint rules**
  - Fix ESLint errors/warnings instead of suppressing them.
  - Make sure indentation is consistent across files
  - Do not disable lint rules unless necessary
  - Don't disable lint rules or other automated checks

## TypeScript

- **Prefer types over `any`**
  - Use `unknown` + narrowing when you don't know a value shape.
- **Avoid implicit `any`**
  - Type function parameters and return types when inference isn't obvious.
- **Infer from generated types**
  - Use `Pick<>` and `Omit<>` on GraphQL generated types instead of redefining.
  - Import types from `@/generated/graphql` rather than duplicating.
- **Avoid Non-Null Assertion Operator**
  - Do not use `!` operator unless necessary.
- **Prefer enums over string literals**
  - Use enums when a string is referenced in multiple places.
- **Keep types close to usage**
  - Define component prop types next to the component unless shared.
- **Avoid using `as` keyword**

## React / React Native

- **Components**
  - Prefer functional components.
  - Keep components small and focused; extract UI pieces into `src/components/`.
- **UI components**
  - Prefer `gluestack-ui` components over React Native primitives.
  - Avoid `react-native` primitives like `Text`, `Pressable`, `TouchableOpacity`, `Button`, `TextInput` when a Gluestack alternative exists.
  - Use the Gluestack `Text` component instead of `react-native` `Text`.
  - Use Gluestack `Center` component instead of `react-native` `View` when centering content.
- **Hooks**
  - Follow Rules of Hooks; keep hook calls at the top level.
- **Conditional rendering**
  - Prefer early returns for loading/error states.
- **Context**
  - Use a separate hook to create context value. Use return type of this hook to define context value type.
- **Project structure**
  - Source code lives under `src/`.
  - App screens live under `src/app/` (expo-router file-based routing).
  - Shared components live under `src/components/`.
  - Page-specific components and logic live under `src/pages/<page-name>/`.
  - Contexts live under `src/contexts/`.
  - Apollo client setup lives under `src/apollo/`.
  - Utility functions live under `src/utils/`.
  - Constants live under `src/constants/`.
  - Gluestack UI components live under `components/ui/` (root level, managed by gluestack CLI).
- **Apollo**
  - When using apollo query or mutation, use loading state returned by the hook instead of defining loading state.

## Data Loading & Pagination

- **Infinite loading for paginated queries**
  - Any query that uses `pagination` variables MUST implement infinite loading/scroll or similar pagination handling.
  - Use `onEndReached` on `FlatList` with a `loadMore` callback to fetch additional pages.
  - Never implement a paginated query that only loads page 1 - always implement full pagination.
- **Apollo cache merging**
  - All pagination data merging MUST be handled centrally by Apollo Client via `createPagingFieldPolicy` in `src/apollo/create-cache.ts`.
  - Do NOT manually merge paginated data in components or hooks.
  - With proper field policies, simply calling the query again with a different page number automatically merges data in cache.
- **Network status**
  - Add `notifyOnNetworkStatusChange: true` to `useQuery` and derive loading states from `NetworkStatus` enum.
  - Do NOT manually manage `isRefreshing` or `isLoadingMore` with `useState`.

## Naming

- **Files & folders**
  - Use `kebab-case` for all file and folder names (e.g. `login-screen.tsx`, `user-profile/`).
  - Context files use `PascalCase` by convention (e.g. `AuthContext.tsx`, `GlobalContext.tsx`).
- **Variables & functions**
  - Use `camelCase` and descriptive names; avoid unclear abbreviations.
  - Use `UPPER_CASE` for constants and GraphQL queries/mutations.
- **Distinguish backend vs UI concepts**
  - Use prefixes/suffixes to clarify data source (e.g., `apiStatus` vs `displayStatus`, `rawData` vs `normalizedData`).
  - Avoid generic names like `status`, `data`, `value` that could mean multiple things.

## Imports

- **Ordering**
  - Group imports: external libraries, then internal modules (`@/`), then relative paths.
- **No unused imports**
  - Remove unused imports/exports as part of the same change.

## General hygiene

- **Small PRs**
  - Keep changes scoped; don't mix refactors with feature/bugfix unless required.
- **Incremental delivery**
  - Take small steps; pause for confirmation before moving on to the next step when requirements are multi-part.
  - Don't make assumptions; ask clarifying questions when something is ambiguous.
- **No dead code**
  - Delete unused functions/components instead of commenting them out.
- **Consistency**
  - Match surrounding code style in the file you're editing.
- **Code quality**
  - Follow best practices.
  - Write scalable code.
  - Prefer descriptive easy to read code over succinct code to make code more readable.
  - Do not duplicate code. Extract common logic into functions, components, or custom hooks.
  - Always confirm that code is not being duplicated.
  - Avoid writing custom code for complex operations. Use external libraries instead. If a library is not available, suggest one.
- **JavaScript style**
  - Avoid chaining ternary operators.
  - Prefer `if` statements over ternary operators in JS code.
  - Always use braces when using `if` conditions.
- **Styling**
  - Avoid inline styles.
  - Use Tailwind as much as possible.
  - Prefer Tailwind tokens (theme colors/spacing/radius) over arbitrary values; use arbitrary values only when there's no token match.
  - Use `classNames` library to manage conditional class names.
  - Never use ternary operators in `className` prop - use `classNames()` instead.
  - Use `gluestack-ui` to implement UI.

## Context

- **Use a separate hook to create context value. Use return type of this hook to define context value type.**
- **Page-specific contexts**
  - Each page should have its own context. Do not share contexts across pages.
  - Avoid cramming page-specific logic into a shared "parent" context.
  - Keep context co-located with the page that uses it under `src/pages/<page-name>/`.
- **Global contexts**
  - `AuthContext` — auth state, `signIn`, `signOut`. Lives inside `ApolloProvider`.
  - `GlobalContext` — global toast wiring and app-wide data (e.g. current user). Lives inside `AuthProvider`.

## UI state & overlays

- **UI state location**
  - Keep UI-only state (e.g. modal open, actionsheet open) in components; do not put UI state into state machines.
- **Page overlays**
  - Prefer rendering page-wide overlays (modals, action sheets, dialogs) in the page root component so they're easy to locate and trigger from multiple subcomponents.
- **Reusable UI behavior**
  - Centralize common overlay behavior (e.g. "close sheet before action") inside the overlay component to avoid repeated `setIsOpen(false)` at call sites.
- **Component structure**
  - Prefer extracting standalone components over defining inline render helpers (e.g. `renderItem`) that are recreated every render.
- **Gluestack Actionsheet & portals**
  - Gluestack `Actionsheet` renders via a React portal, breaking context propagation. Never call `useContext` (or any custom context hook) inside a component that renders inside an `Actionsheet`.
  - Instead, read all required data in a parent component that lives inside the provider tree, and pass data down as props.

## Component APIs

- **Prefer cohesive props**
  - When props come from the same data source, pass the source object rather than individual fields.
  - Let the component extract what it needs internally.

## Form Inputs

- **Use uncontrolled inputs**
  - All text inputs should be uncontrolled for smooth typing performance.
  - Use `defaultValue` to set initial text once.
  - Get updated text from the change handler (e.g. `onChangeText`).
  - Avoid using `value` prop with React state for text inputs.
- **Use `react-hook-form` + `zod` for forms with validation**
  - Use `useForm` with `zodResolver` for any form that requires validation.
  - Use `Controller` to connect Gluestack `Input`/`InputField` to `react-hook-form`'s `control`. This intentionally uses the `value` prop — this is correct and does not conflict with the uncontrolled rule above.
  - Use `FormControl`, `FormControlError`, `FormControlErrorText` for displaying validation errors.
  - Declare `let errorContent: ReactNode = null` + `if (errorMessage)` inside each `Controller` render — do not use inline ternaries for error display.
  - Set `mode: "onSubmit"` and `reValidateMode: "onChange"` so errors only appear after first submission attempt.
  - Call `reset()` on successful submit and on sheet/modal close.
  - Use `isValid` from `formState` to drive submit button disabled state.

## Comments

- **Explain WHY, not WHAT**
  - Comments should explain intent, not describe what code does.
  - Code should be self-documenting through clear naming.
  - Delete comments that simply restate the code.

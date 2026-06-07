import React from 'react';

import { PushwooshScripts } from './pushwoosh-scripts';

type GlobalScriptsErrorBoundaryProps = {
  children: React.ReactNode;
};

type GlobalScriptsErrorBoundaryState = {
  hasError: boolean;
};

class GlobalScriptsErrorBoundary extends React.Component<
  GlobalScriptsErrorBoundaryProps,
  GlobalScriptsErrorBoundaryState
> {
  public constructor(props: GlobalScriptsErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  public static getDerivedStateFromError(): GlobalScriptsErrorBoundaryState {
    return { hasError: true };
  }

  public render(): React.ReactNode {
    if (this.state.hasError) {
      return null;
    }

    return this.props.children;
  }
}

export function GlobalScripts() {
  return (
    <GlobalScriptsErrorBoundary>
      <PushwooshScripts />
    </GlobalScriptsErrorBoundary>
  );
}

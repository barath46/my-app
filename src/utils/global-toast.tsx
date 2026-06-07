import type { ReactNode } from 'react';

import { Toast, ToastDescription, ToastTitle } from '@/components/ui/toast';

type ToastRenderParams = {
  id: string | number;
};

type ToastApi = {
  show: (options: {
    placement?: 'top' | 'bottom';
    duration?: number;
    render: (params: ToastRenderParams) => ReactNode;
  }) => void;
};

let toastApi: ToastApi | undefined;

export type GlobalToastAction =
  | 'error'
  | 'warning'
  | 'success'
  | 'info'
  | 'muted';
export type GlobalToastVariant = 'solid' | 'outline';

export function setGlobalToastApi(api: ToastApi | undefined) {
  toastApi = api;
}

export function showGlobalToast(params: {
  title?: string;
  description?: string;
  action?: GlobalToastAction;
  variant?: GlobalToastVariant;
  placement?: 'top' | 'bottom';
  duration?: number;
}) {
  if (!toastApi) {
    return;
  }

  const {
    title,
    description,
    action = 'muted',
    variant = 'solid',
    placement = 'top',
    duration = 3000,
  } = params;

  if (!title && !description) {
    return;
  }

  toastApi.show({
    placement,
    duration,
    render: ({ id }) => {
      const nativeID = `toast-${String(id)}`;

      return (
        <Toast nativeID={nativeID} action={action} variant={variant}>
          {title ? <ToastTitle>{title}</ToastTitle> : null}
          {description ? (
            <ToastDescription>{description}</ToastDescription>
          ) : null}
        </Toast>
      );
    },
  });
}

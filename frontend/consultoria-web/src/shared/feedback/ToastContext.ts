import { createContext } from 'react';

export type ToastSeverity = 'success' | 'error' | 'warning' | 'info';

interface ToastContextValue {
  showToast: (message: string, severity?: ToastSeverity) => void;

  showSuccess: (message: string) => void;

  showError: (message: string) => void;

  showWarning: (message: string) => void;

  showInfo: (message: string) => void;
}

export const ToastContext = createContext<ToastContextValue | undefined>(undefined);

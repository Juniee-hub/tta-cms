import { create } from 'zustand';
import { ToastProps } from '@/components/ui/toast';

export type ToasterToast = ToastProps & {
  id: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  duration?: number;
  manualDismiss?: boolean;
};

interface ToastState {
  toasts: ToasterToast[];
  addToast: (toast: Omit<ToasterToast, 'id'>) => void;
  updateToast: (toast: Partial<ToasterToast>) => void;
  dismissToast: (toastId?: string) => void;
  removeToast: (toastId?: string) => void;
}

const TOAST_LIMIT = 3;
const TOAST_REMOVE_DELAY = 100;
const DEFAULT_DURATION = 3000; // 3 seconds

let count = 0;
function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER;
  return count.toString();
}

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  addToast: (toast) => {
    const id = genId();
    const duration = toast.duration ?? DEFAULT_DURATION;
    const manualDismiss = toast.manualDismiss ?? false;

    set((state) => ({
      toasts: [{ ...toast, id, open: true, duration, manualDismiss }, ...state.toasts].slice(0, TOAST_LIMIT),
    }));

    // Auto dismiss after duration if not manual dismiss
    if (!manualDismiss) {
      setTimeout(() => {
        set((state) => ({
          toasts: state.toasts.map((t) =>
            t.id === id ? { ...t, open: false } : t
          ),
        }));
        
        setTimeout(() => {
          set((state) => ({
            toasts: state.toasts.filter((t) => t.id !== id),
          }));
        }, TOAST_REMOVE_DELAY);
      }, duration);
    }

    return id;
  },
  updateToast: (toast) => {
    set((state) => ({
      toasts: state.toasts.map((t) => (t.id === toast.id ? { ...t, ...toast } : t)),
    }));
  },
  dismissToast: (toastId) => {
    set((state) => ({
      toasts: state.toasts.map((t) =>
        t.id === toastId || toastId === undefined
          ? { ...t, open: false }
          : t
      ),
    }));
    if (toastId) {
      setTimeout(() => {
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== toastId),
        }));
      }, TOAST_REMOVE_DELAY);
    }
  },
  removeToast: (toastId) => {
    set((state) => ({
      toasts: toastId
        ? state.toasts.filter((t) => t.id !== toastId)
        : [],
    }));
  },
})); 
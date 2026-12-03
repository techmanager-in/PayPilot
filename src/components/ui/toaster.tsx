'use client';

import * as React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

type ToastKind = 'success' | 'error' | 'info';

interface ToastItem {
  id: string;
  kind: ToastKind;
  message: string;
}

type ToastListener = (item: ToastItem) => void;
const listeners = new Set<ToastListener>();

function emit(kind: ToastKind, message: string) {
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const item: ToastItem = { id, kind, message };
  listeners.forEach((listener) => listener(item));
}

export const toast = {
  success: (message: string) => emit('success', message),
  error: (message: string) => emit('error', message),
  info: (message: string) => emit('info', message),
};

export function Toaster() {
  const [items, setItems] = React.useState<ToastItem[]>([]);

  React.useEffect(() => {
    const listener: ToastListener = (item) => {
      setItems((prev) => [...prev, item]);
      setTimeout(() => {
        setItems((prev) => prev.filter((t) => t.id !== item.id));
      }, 4500);
    };
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  if (items.length === 0) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex w-full max-w-sm flex-col gap-2"
      aria-live="polite"
    >
      {items.map((item) => (
        <div
          key={item.id}
          className={cn(
            'flex items-start gap-3 rounded-lg border bg-white p-3.5 text-sm shadow-lg',
            item.kind === 'success' && 'border-emerald-200 text-emerald-900',
            item.kind === 'error' && 'border-rose-200 text-rose-900',
            item.kind === 'info' && 'border-slate-200 text-slate-900'
          )}
        >
          {item.kind === 'success' && (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
          )}
          {item.kind === 'error' && (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
          )}
          {item.kind === 'info' && (
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
          )}
          <p className="flex-1 leading-snug">{item.message}</p>
          <button
            type="button"
            onClick={() =>
              setItems((prev) => prev.filter((t) => t.id !== item.id))
            }
            className="rounded p-0.5 text-slate-400 hover:text-slate-600 cursor-pointer"
            aria-label="Dismiss notification"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}

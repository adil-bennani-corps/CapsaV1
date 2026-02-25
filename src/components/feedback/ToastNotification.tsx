"use client";

import * as Toast from "@radix-ui/react-toast";
import { useState, createContext, useContext, useCallback } from "react";
import { cn } from "@/lib/utils";
import { X, CheckCircle2, AlertCircle, Info } from "lucide-react";

type ToastType = "success" | "error" | "info";

interface ToastData {
  id: string;
  title: string;
  description?: string;
  type: ToastType;
}

interface ToastContextValue {
  toast: (data: Omit<ToastData, "id">) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

const iconMap = {
  success: <CheckCircle2 size={18} className="text-success" />,
  error: <AlertCircle size={18} className="text-error" />,
  info: <Info size={18} className="text-sage" />,
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const addToast = useCallback((data: Omit<ToastData, "id">) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { ...data, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  }, []);

  return (
    <ToastContext.Provider value={{ toast: addToast }}>
      <Toast.Provider swipeDirection="right">
        {children}
        {toasts.map((t) => (
          <Toast.Root
            key={t.id}
            className={cn(
              "flex items-start gap-[var(--space-1)] rounded-[var(--radius-md)] border border-anthracite/8 bg-off-white p-[var(--space-2)] shadow-[0_4px_24px_rgba(47,62,70,0.1)]",
              "data-[state=open]:animate-in data-[state=closed]:animate-out",
              "data-[state=open]:fade-in data-[state=closed]:fade-out"
            )}
          >
            <div className="mt-0.5">{iconMap[t.type]}</div>
            <div className="flex-1">
              <Toast.Title className="text-[14px] font-bold text-anthracite">
                {t.title}
              </Toast.Title>
              {t.description && (
                <Toast.Description className="mt-0.5 text-[12px] text-slate">
                  {t.description}
                </Toast.Description>
              )}
            </div>
            <Toast.Close className="touch-target rounded-[var(--radius-sm)] p-1 transition-colors duration-[var(--duration-fast)] hover:bg-ceramic-dark">
              <X size={14} />
            </Toast.Close>
          </Toast.Root>
        ))}
        <Toast.Viewport className="fixed bottom-[var(--space-3)] right-[var(--space-3)] z-[100] flex w-96 max-w-[calc(100vw-2rem)] flex-col gap-[var(--space-1)]" />
      </Toast.Provider>
    </ToastContext.Provider>
  );
}

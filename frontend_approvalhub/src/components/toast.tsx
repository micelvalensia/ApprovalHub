"use client";

import { useState, useEffect } from "react";
import { X, CheckCircle, XCircle, AlertTriangle, Info } from "lucide-react";

// Types
type ToastType = "success" | "error" | "warning" | "info";

type ToastListener = (type: ToastType, title: string, message: string) => void;

interface Toast {
  id: number;
  type: ToastType;
  title: string;
  message: string;
  removing?: boolean;
}

// Toast Manager (Global State)
let listeners: ToastListener[] = [];
let toastId = 0;

const toastManager = {
  subscribe(listener: ToastListener) {
    listeners.push(listener);
    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  },

  emit(type: ToastType, title: string, message: string) {
    listeners.forEach((listener) => listener(type, title, message));
  },
};

// Public API - Mirip react-toastify
export const toast = {
  success: (title: string, message: string) =>
    toastManager.emit("success", title, message),
  error: (title: string, message: string) =>
    toastManager.emit("error", title, message),
  warning: (title: string, message: string) =>
    toastManager.emit("warning", title, message),
  info: (title: string, message: string) =>
    toastManager.emit("info", title, message),
};

// Toast Container Component
export default function ToastContainer() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    const unsubscribe = toastManager.subscribe(
      (type: ToastType, title: string, message: string) => {
        const id = ++toastId;
        setToasts((prev) => [...prev, { id, type, title, message }]);

        setTimeout(() => {
          removeToast(id);
        }, 6000);
      },
    );

    return unsubscribe;
  }, []);

  const removeToast = (id: number) => {
    setToasts((prev) =>
      prev.map((t) => (t.id === id ? { ...t, removing: true } : t)),
    );

    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 300);
  };

  const toastConfig = {
    success: {
      icon: CheckCircle,
      color: "#10b981",
      bg: "#ecfdf5",
    },
    error: {
      icon: XCircle,
      color: "#ef4444",
      bg: "#fef2f2",
    },
    warning: {
      icon: AlertTriangle,
      color: "#f59e0b",
      bg: "#fffbeb",
    },
    info: {
      icon: Info,
      color: "#3b82f6",
      bg: "#eff6ff",
    },
  };

  return (
    <>
      <div className="fixed top-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-none">
        {toasts.map((toast, index) => {
          const config = toastConfig[toast.type];
          const Icon = config.icon;

          return (
            <div
              key={toast.id}
              style={{
                animationName: toast.removing ? "slideOut" : "slideIn",
                animationDuration: "0.3s",
                animationTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                animationFillMode: "forwards",
                animationDelay: toast.removing ? "0s" : `${index * 0.05}s`,
                opacity: 0,
              }}
              className="pointer-events-auto"
            >
              <div
                className="w-[380px] rounded-lg border shadow-lg"
                style={{
                  backgroundColor: "#ffffff",
                  borderColor: "#e5e7eb",
                }}
              >
                <div className="p-4 flex items-start gap-3">
                  {/* Icon */}
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: config.bg,
                    }}
                  >
                    <Icon
                      style={{ color: config.color }}
                      className="w-5 h-5"
                      strokeWidth={2}
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0 pt-1">
                    <h3
                      className="font-semibold text-sm mb-1"
                      style={{ color: "#111827" }}
                    >
                      {toast.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "#6b7280" }}
                    >
                      {toast.message}
                    </p>
                  </div>

                  {/* Close button */}
                  <button
                    onClick={() => removeToast(toast.id)}
                    className="w-7 h-7 rounded flex items-center justify-center shrink-0 transition-colors"
                    style={{
                      color: "#9ca3af",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "#f3f4f6";
                      e.currentTarget.style.color = "#111827";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                      e.currentTarget.style.color = "#9ca3af";
                    }}
                  >
                    <X className="w-4 h-4" strokeWidth={2} />
                  </button>
                </div>

                {/* Progress bar */}
                <div
                  className="h-1 relative overflow-hidden"
                  style={{
                    backgroundColor: "#f3f4f6",
                  }}
                >
                  <div
                    className="absolute inset-0 origin-left"
                    style={{
                      backgroundColor: config.color,
                      animationName: "progress",
                      animationDuration: "6s",
                      animationTimingFunction: "linear",
                      animationFillMode: "forwards",
                    }}
                  ></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(100%);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideOut {
          from {
            opacity: 1;
            transform: translateX(0);
          }
          to {
            opacity: 0;
            transform: translateX(100%);
          }
        }

        @keyframes progress {
          from {
            transform: scaleX(1);
          }
          to {
            transform: scaleX(0);
          }
        }
      `}</style>
    </>
  );
}

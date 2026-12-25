import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { X } from "lucide-react";
import { CheckmarkDraw, TextDecode } from "./FueraMotionPrimitives";

export interface ToastEntry {
  id: number;
  tag: string;
  title: string;
  detail?: string;
}

interface ToastContextValue {
  pushToast: (toast: Omit<ToastEntry, "id">) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useFueraToast() {
  const ctx = useContext(ToastContext);
  return useMemo(
    () =>
      ctx ?? {
        pushToast: () => {},
      },
    [ctx]
  );
}

/**
 * Stacked compressed Toast Stack displaying live typography confirmation badges
 * (theme wipe, division filter, swipe-to-scope, form submissions) with self-drawing checkmarks.
 */
export function FueraToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastEntry[]>([]);
  const nextIdRef = useRef(1);

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback((toast: Omit<ToastEntry, "id">) => {
    const id = nextIdRef.current++;
    setToasts((prev) => [{ ...toast, id }, ...prev].slice(0, 3));
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3800);
  }, []);

  return (
    <ToastContext.Provider value={{ pushToast }}>
      {children}
      {toasts.length > 0 && (
        <div
          aria-live="polite"
          aria-label="Notifications"
          data-toast-stack=""
          className="pointer-events-none fixed bottom-5 left-5 z-[1040] flex flex-col-reverse items-start w-[min(340px,calc(100vw-2.5rem))]"
        >
          {toasts.map((toast, idx) => {
            const scale = 1 - idx * 0.055;
            const translateY = -(idx * 10);
            const opacity = idx === 0 ? 1 : idx === 1 ? 0.88 : 0.72;
            return (
              <div
                key={toast.id}
                role="status"
                style={{
                  transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
                  opacity,
                  zIndex: 30 - idx,
                  marginTop: idx === 0 ? 0 : -44,
                }}
                className="pointer-events-auto w-full rounded-2xl bg-[#131317]/95 backdrop-blur-md border border-white/15 shadow-[0_18px_42px_rgba(0,0,0,0.45)] px-4 py-3 text-white transition-[transform,opacity] duration-300"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span className="mt-0.5 text-[#ff3b5c]">
                      <CheckmarkDraw size={18} />
                    </span>
                    <div className="min-w-0">
                      <div
                        className="text-[10px] uppercase tracking-[0.14em] text-[#ff3b5c] font-semibold"
                        style={{ fontFamily: "'Geist Mono', monospace" }}
                      >
                        <TextDecode text={toast.tag} durationMs={320} />
                      </div>
                      <div className="text-xs font-semibold text-white leading-snug mt-0.5">
                        {toast.title}
                      </div>
                      {toast.detail && (
                        <div className="text-[11px] text-white/70 truncate mt-0.5">
                          {toast.detail}
                        </div>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => dismiss(toast.id)}
                    aria-label="Dismiss notification"
                    className="text-white/55 hover:text-white p-1 rounded-lg bg-transparent border-0 cursor-pointer shrink-0"
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </ToastContext.Provider>
  );
}

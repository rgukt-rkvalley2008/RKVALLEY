"use client";

import React, { useEffect } from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

interface ToastProps {
  message: string | null;
  type?: "success" | "error" | "info";
  title?: string;
  onClose?: () => void;
  duration?: number;
}

export default function Toast({ 
  message, 
  type = "success", 
  title, 
  onClose,
  duration = 4500 
}: ToastProps) {
  useEffect(() => {
    if (!message || !onClose) return;
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [message, onClose, duration]);

  if (!message) return null;

  const isSuccess = type === "success";
  const isError = type === "error";

  const defaultTitle = isSuccess ? "Success!" : isError ? "Error" : "Notification";

  return (
    <>
      <style>{`
        @keyframes toastSlideInRight {
          0% {
            opacity: 0;
            transform: translateY(20px) scale(0.92);
          }
          70% {
            opacity: 1;
            transform: translateY(-2px) scale(1.02);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes toastProgressAnim {
          0% { width: 100%; }
          100% { width: 0%; }
        }
      `}</style>
      
      <div 
        role="status"
        aria-live="polite"
        className="fixed bottom-6 right-6 z-[99999] pointer-events-auto transition-all"
        style={{
          animation: "toastSlideInRight 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards"
        }}
      >
        <div className={`relative flex items-start gap-3.5 p-4 pr-11 rounded-2xl shadow-2xl backdrop-blur-xl border max-w-sm sm:max-w-md min-w-[320px] overflow-hidden ${
          isSuccess
            ? "bg-white/98 border-emerald-500/40 text-slate-900 shadow-emerald-950/20 ring-1 ring-emerald-500/25"
            : isError
            ? "bg-white/98 border-red-500/40 text-slate-900 shadow-red-950/20 ring-1 ring-red-500/25"
            : "bg-white/98 border-blue-500/40 text-slate-900 shadow-blue-950/20 ring-1 ring-blue-500/25"
        }`}>
          {/* Left Icon with vibrant gradient ring */}
          <div className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center shadow-md ${
            isSuccess 
              ? "bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-emerald-500/35" 
              : isError 
              ? "bg-gradient-to-br from-red-500 to-red-600 text-white shadow-red-500/35" 
              : "bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-blue-500/35"
          }`}>
            {isSuccess && <CheckCircle2 className="w-5 h-5 stroke-[2.5]" />}
            {isError && <AlertCircle className="w-5 h-5 stroke-[2.5]" />}
            {!isSuccess && !isError && <Info className="w-5 h-5 stroke-[2.5]" />}
          </div>

          {/* Text Content */}
          <div className="flex-1 min-w-0 pt-0.5">
            <h4 className={`text-sm font-bold tracking-tight ${
              isSuccess ? "text-emerald-900" : isError ? "text-red-900" : "text-blue-900"
            }`}>
              {title || defaultTitle}
            </h4>
            <p className="text-xs text-slate-600 font-medium mt-0.5 leading-relaxed">
              {message}
            </p>
          </div>

          {/* Close Button */}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="absolute top-3 right-3 p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Close notification"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          {/* Bottom animated progress indicator */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-100 overflow-hidden">
            <div 
              className={`h-full ${
                isSuccess ? "bg-emerald-500" : isError ? "bg-red-500" : "bg-blue-500"
              }`}
              style={{
                animation: `toastProgressAnim ${duration}ms linear forwards`
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
}

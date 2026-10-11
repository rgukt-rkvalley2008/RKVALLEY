"use client";

import React from "react";

interface ToastProps {
  message: string | null;
  type?: "success" | "error" | "info";
}

export default function Toast({ message, type = "success" }: ToastProps) {
  if (!message) return null;

  const isSuccess = type === "success";
  const isError = type === "error";

  return (
    <div className="fixed bottom-6 right-6 z-[120] animate-toast-pop flex flex-col overflow-hidden bg-white/95 backdrop-blur-md text-slate-800 rounded-2xl shadow-xl shadow-slate-900/10 border border-slate-200/90 max-w-sm">
      <div className="flex items-center gap-2.5 px-4 py-2.5">
        <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 animate-check-pop ${
          isSuccess 
            ? "bg-emerald-500 text-white shadow-sm shadow-emerald-500/30" 
            : isError 
            ? "bg-red-500 text-white shadow-sm shadow-red-500/30" 
            : "bg-blue-500 text-white shadow-sm shadow-blue-500/30"
        }`}>
          {isSuccess ? (
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          ) : isError ? (
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          ) : (
            <span className="text-[10px] font-bold">i</span>
          )}
        </div>
        <span className="font-semibold text-xs tracking-tight text-slate-800 pr-1">
          {message}
        </span>
      </div>
      <div className="h-0.5 bg-slate-100 w-full overflow-hidden">
        <div className={`h-full animate-toast-progress ${
          isSuccess ? "bg-emerald-500" : isError ? "bg-red-500" : "bg-blue-500"
        }`}></div>
      </div>
    </div>
  );
}

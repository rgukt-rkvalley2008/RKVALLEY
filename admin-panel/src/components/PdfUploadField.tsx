"use client";

import React, { useRef, useState } from "react";
import { FileText, Upload, X, Loader2 } from "lucide-react";

interface PdfUploadFieldProps {
  fileName: string;
  fileSize?: string;
  onFileNameChange: (name: string) => void;
  onFileSizeChange?: (size: string) => void;
  fileNameLabel?: string;
  fileNamePlaceholder?: string;
  showSizeField?: boolean;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(2).replace(/\.00$/, "")} MB`;
}

export default function PdfUploadField({
  fileName,
  fileSize = "",
  onFileNameChange,
  onFileSizeChange,
  fileNameLabel = "PDF File Name",
  fileNamePlaceholder = "Document_2026.pdf",
  showSizeField = true,
}: PdfUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");

  const handleFile = async (file: File) => {
    setError("");
    const isPdf =
      file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
    if (!isPdf) {
      setError("Please select a valid PDF (.pdf) file.");
      return;
    }

    // Immediate auto-detection of name & size
    onFileNameChange(file.name);
    onFileSizeChange?.(formatBytes(file.size));

    setIsUploading(true);
    setUploadProgress(0);
    try {
      const body = new FormData();
      body.append("file", file);

      const data = await new Promise<{ fileName: string; size: string; error?: string }>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open("POST", "/api/upload-pdf");

        xhr.upload.onprogress = (event) => {
          if (event.lengthComputable) {
            const pct = Math.min(100, Math.round((event.loaded / event.total) * 100));
            setUploadProgress(pct);
          }
        };

        xhr.onload = () => {
          try {
            const parsed = JSON.parse(xhr.responseText || "{}");
            if (xhr.status >= 200 && xhr.status < 300) {
              setUploadProgress(100);
              resolve(parsed);
            } else {
              reject(new Error(parsed.error || "Failed to upload PDF."));
            }
          } catch {
            reject(new Error("Invalid server response while uploading PDF."));
          }
        };

        xhr.onerror = () => reject(new Error("Network error while uploading PDF."));
        xhr.send(body);
      });

      onFileNameChange(data.fileName);
      onFileSizeChange?.(data.size);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to upload PDF.");
    } finally {
      setIsUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-3">
      <div
        onClick={() => !isUploading && inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          const dropped = e.dataTransfer.files?.[0];
          if (dropped) handleFile(dropped);
        }}
        className={`flex items-center justify-between gap-4 border-2 border-dashed rounded-xl px-4 py-3 cursor-pointer transition-all ${
          isDragging
            ? "border-red-500 bg-red-50/70"
            : "border-slate-200 bg-slate-50/70 hover:border-red-300 hover:bg-red-50/30"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="hidden"
          onChange={(e) => {
            const selected = e.target.files?.[0];
            if (selected) handleFile(selected);
          }}
        />
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="w-9 h-9 rounded-lg bg-red-100 text-red-700 flex items-center justify-center shrink-0">
            {isUploading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : fileName ? (
              <FileText className="w-4 h-4" />
            ) : (
              <Upload className="w-4 h-4" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-slate-700 truncate">
                {isUploading
                  ? `Uploading ${fileName}...`
                  : fileName
                  ? fileName
                  : "Click or drag & drop PDF here"}
              </p>
              {isUploading && (
                <span className="text-xs font-bold text-red-700 tabular-nums shrink-0">
                  {uploadProgress}%
                </span>
              )}
            </div>
            {isUploading ? (
              <div className="mt-1.5 w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-red-700 rounded-full transition-all duration-150"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            ) : (
              <p className="text-xs text-slate-400">
                {fileSize
                  ? `Detected size: ${fileSize} • Click to replace`
                  : "Auto-detects file name & size (max 25 MB)"}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {fileName && !isUploading && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onFileNameChange("");
                onFileSizeChange?.("");
              }}
              className="p-1.5 rounded-lg text-slate-400 hover:text-red-700 hover:bg-red-50 transition-colors"
              aria-label="Remove PDF"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <span className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 shadow-sm">
            {fileName ? "Replace PDF" : "Choose PDF"}
          </span>
        </div>
      </div>

      {error && (
        <p className="text-xs font-medium text-red-600">{error}</p>
      )}

      <div className={`grid ${showSizeField ? "grid-cols-2" : "grid-cols-1"} gap-5`}>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            {fileNameLabel}
          </label>
          <input
            type="text"
            placeholder={fileNamePlaceholder}
            className="w-full border border-slate-200 rounded-xl px-4 py-2.5 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all text-sm outline-none shadow-sm"
            value={fileName}
            onChange={(e) => onFileNameChange(e.target.value)}
          />
        </div>
        {showSizeField && (
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              PDF File Size
            </label>
            <input
              type="text"
              placeholder="2.4 MB"
              className="w-full border border-slate-200 rounded-xl px-4 py-2.5 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all text-sm outline-none shadow-sm"
              value={fileSize}
              onChange={(e) => onFileSizeChange?.(e.target.value)}
            />
          </div>
        )}
      </div>
    </div>
  );
}

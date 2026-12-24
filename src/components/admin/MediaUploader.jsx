"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2, Trash2, Upload, Video } from "lucide-react";

const IMAGE_ACCEPT = "image/jpeg,image/png,image/webp,image/gif,image/avif";

export default function MediaUploader({
  value = "",
  fileId = "",
  onChange,
  onFileId,
  onUploaded,
  accept = IMAGE_ACCEPT,
  previewVideo = false,
  disabled = false,
}) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const allowVideo = String(accept).includes("video");

  async function uploadFile(file) {
    if (!file || disabled || uploading) return;
    setError("");

    const isVideo = String(file.type || "").startsWith("video/");
    const isImage = String(file.type || "").startsWith("image/");
    if (!isImage && !isVideo) {
      setError("Please choose an image or video file.");
      return;
    }
    if (isVideo && file.size > 80 * 1024 * 1024) {
      setError("Video is too large. Maximum size is 80 MB.");
      return;
    }
    if (isImage && file.size > 15 * 1024 * 1024) {
      setError("Image is too large. Maximum size is 15 MB.");
      return;
    }

    setUploading(true);
    try {
      const body = new FormData();
      body.append("file", file);
      const response = await fetch("/api/admin/upload", { method: "POST", body });
      let data = null;
      try {
        data = await response.json();
      } catch {
        data = null;
      }
      if (!response.ok || !data?.ok || !data.url) {
        setError(data?.error || "Upload failed. Please try again.");
        return;
      }
      onChange?.(data.url);
      onFileId?.(data.fileId || "");
      onUploaded?.(data);
    } catch {
      setError("Upload failed. Check your connection and try again.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function onInputChange(e) {
    const file = e.target.files?.[0];
    if (file) uploadFile(file);
  }

  function onDrop(e) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) {
      if (!allowVideo && String(file.type || "").startsWith("video/")) {
        setError("Only image files are allowed here.");
        return;
      }
      uploadFile(file);
    }
  }

  function clearMedia() {
    setError("");
    onChange?.("");
    onFileId?.("");
    onUploaded?.(null);
    if (inputRef.current) inputRef.current.value = "";
  }

  const hasValue = Boolean(value);

  return (
    <div className="space-y-2.5">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        className={`flex flex-col gap-3 rounded-2xl border-2 border-dashed p-3 transition sm:flex-row sm:items-center ${
          dragOver ? "border-blue-400 bg-blue-50" : "border-slate-200 bg-slate-50/70"
        }`}
      >
        <div className="relative h-24 w-full shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white sm:w-36">
          {hasValue ? (
            previewVideo ? (
              <video src={value} className="h-full w-full object-cover" muted playsInline preload="metadata" />
            ) : (
              <img src={value} alt="" className="h-full w-full object-cover" />
            )
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-slate-400">
              {allowVideo ? <Video className="h-6 w-6" /> : <ImagePlus className="h-6 w-6" />}
              <span className="text-[10.5px] font-bold uppercase tracking-wide">No file</span>
            </div>
          )}
          {uploading && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/80">
              <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={disabled || uploading}
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-3.5 py-2 text-[12.5px] font-extrabold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
              {uploading ? "Uploading…" : hasValue ? "Replace file" : "Upload file"}
            </button>
            {hasValue && (
              <button
                type="button"
                disabled={disabled || uploading}
                onClick={clearMedia}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[12.5px] font-bold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 disabled:opacity-60"
              >
                <Trash2 className="h-4 w-4" />
                Remove
              </button>
            )}
            <input
              ref={inputRef}
              type="file"
              accept={accept}
              onChange={onInputChange}
              className="sr-only"
              disabled={disabled || uploading}
              tabIndex={-1}
            />
          </div>
          <p className="mt-2 text-[11.5px] font-semibold text-slate-500">
            {allowVideo ? "Drop or choose an image (max 15 MB) or video (max 80 MB)." : "Drop or choose an image (JPG, PNG, WebP, GIF, AVIF; max 15 MB)."}
          </p>
          {fileId && <p className="mt-0.5 truncate text-[10.5px] font-semibold text-emerald-700">Linked to ImageKit file</p>}
        </div>
      </div>

      <input
        type="text"
        value={value}
        onChange={(e) => {
          onChange?.(e.target.value);
          onFileId?.("");
        }}
        disabled={disabled || uploading}
        placeholder="Or paste a direct image/video URL (https://…)"
        aria-label="Or paste a direct media URL"
        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[12.5px] font-semibold text-slate-700 outline-none transition placeholder:font-medium placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 disabled:bg-slate-50"
      />
      {error && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-[12px] font-bold text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

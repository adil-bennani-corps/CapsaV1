"use client";

import { useCallback, useState } from "react";
import { cn } from "@/lib/utils";
import { Upload, X, Image } from "lucide-react";

interface FileUploaderProps {
  label?: string;
  accept?: string;
  maxSizeMB?: number;
  onFileSelect: (file: File | null) => void;
  className?: string;
}

export function FileUploader({
  label = "Téléchargez votre logo",
  accept = "image/png,image/jpeg,image/svg+xml",
  maxSizeMB = 5,
  onFileSelect,
  className,
}: FileUploaderProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFile = useCallback(
    (file: File | null) => {
      setError(null);
      if (!file) {
        setPreview(null);
        onFileSelect(null);
        return;
      }
      if (file.size > maxSizeMB * 1024 * 1024) {
        setError(`Le fichier dépasse ${maxSizeMB}MB`);
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target?.result as string);
      reader.readAsDataURL(file);
      onFileSelect(file);
    },
    [maxSizeMB, onFileSelect]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  return (
    <div className={cn("space-y-[6px]", className)}>
      <label className="block text-[14px] font-medium text-anthracite">
        {label}
      </label>

      {preview ? (
        <div className="relative flex items-center gap-[var(--space-2)] rounded-[var(--radius-md)] border border-anthracite/12 bg-off-white p-[var(--space-2)]">
          <img
            src={preview}
            alt="Preview"
            className="h-16 w-16 rounded-[var(--radius-sm)] bg-ceramic object-contain"
          />
          <div className="flex-1">
            <p className="text-[14px] font-medium text-anthracite">Logo chargé</p>
            <p className="text-[12px] text-slate">Prêt pour la prévisualisation</p>
          </div>
          <button
            type="button"
            onClick={() => handleFile(null)}
            className="touch-target flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] transition-colors duration-[var(--duration-fast)] hover:bg-ceramic-dark"
            aria-label="Supprimer"
          >
            <X size={16} />
          </button>
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          className={cn(
            "flex flex-col items-center justify-center rounded-[var(--radius-md)] border-2 border-dashed p-[var(--space-4)] text-center transition-colors duration-[var(--duration-fast)]",
            dragOver
              ? "border-neon bg-neon/5"
              : "border-anthracite/12 bg-off-white hover:border-anthracite/25"
          )}
        >
          <div className="mb-[var(--space-1)] flex h-12 w-12 items-center justify-center rounded-full bg-ceramic-dark">
            {dragOver ? (
              <Image size={20} className="text-sage" />
            ) : (
              <Upload size={20} className="text-slate" />
            )}
          </div>
          <p className="text-[14px] font-medium text-anthracite">
            Glissez votre fichier ici
          </p>
          <p className="mt-1 text-[12px] text-slate">
            ou{" "}
            <label className="cursor-pointer font-bold text-sage hover:underline">
              parcourir
              <input
                type="file"
                accept={accept}
                className="hidden"
                onChange={(e) => handleFile(e.target.files?.[0] || null)}
              />
            </label>
          </p>
          <p className="mt-[var(--space-1)] text-[12px] text-slate/60">
            PNG, JPG ou SVG — Max {maxSizeMB}MB
          </p>
        </div>
      )}

      {error && <p className="text-[12px] text-error">{error}</p>}
    </div>
  );
}

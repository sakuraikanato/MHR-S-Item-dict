"use client";

import Image from "next/image";

interface ImageModalProps {
  open: boolean;
  src: string;
  alt: string;
  caption?: string;
  onClose: () => void;
}

export function ImageModal({ open, src, alt, caption, onClose }: ImageModalProps) {
  if (!open) {
    return null;
  }

  return (
    <button
      type="button"
      aria-label="画像を閉じる"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 text-left"
    >
      <div className="max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-[color:var(--surface)] shadow-2xl">
        <div className="border-b border-[color:var(--border)] p-4">
          <p className="text-sm font-medium text-[color:var(--foreground)]">{alt}</p>
          {caption ? <p className="mt-1 text-sm text-[color:var(--muted)]">{caption}</p> : null}
        </div>
        <div className="relative aspect-[16/9] w-full bg-black/5">
          <Image src={src} alt={alt} fill className="object-contain p-4" unoptimized />
        </div>
      </div>
    </button>
  );
}
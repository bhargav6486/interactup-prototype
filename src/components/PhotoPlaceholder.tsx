import React from "react";
import { Image as ImageIcon } from "lucide-react";

interface PhotoPlaceholderProps {
  label: string;
  aspect?: string;
}

export function PhotoPlaceholder({ label, aspect = "aspect-[16/10]" }: PhotoPlaceholderProps) {
  return (
    <div
      className={`flex ${aspect} w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-border-subtle bg-stone/70 p-6 text-center`}
    >
      <ImageIcon className="h-7 w-7 text-ink-muted" aria-hidden="true" />
      <p className="mt-2 text-xs font-semibold text-ink-muted">
        Placeholder photo
      </p>
      <p className="mt-1 max-w-xs text-xs text-ink-secondary">{label}</p>
    </div>
  );
}

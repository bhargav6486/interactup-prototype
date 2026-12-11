import React from "react";
import { Image as ImageIcon } from "lucide-react";

interface PhotoSlotProps {
  label: string;
  aspect?: string;
}

/**
 * Shared photo slot for upcoming verified event/campus photography.
 */
export function PhotoSlot({ label, aspect = "aspect-[16/10]" }: PhotoSlotProps) {
  return (
    <div
      className={`glass flex ${aspect} w-full flex-col items-center justify-center rounded-[20px] p-6 text-center`}
    >
      <ImageIcon className="h-7 w-7 text-ink-muted" aria-hidden="true" />
      <p className="mt-2 text-sm font-medium text-ink-secondary">{label}</p>
    </div>
  );
}

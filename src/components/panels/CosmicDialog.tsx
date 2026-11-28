"use client";

import { ReactNode, useEffect, useId, useRef } from "react";
import { X } from "lucide-react";

interface CosmicDialogProps {
  open: boolean;
  onClose: () => void;
  kicker: string;
  title: string;
  children: ReactNode;
  maxWidthClass?: string;
}

export default function CosmicDialog({
  open,
  onClose,
  kicker,
  title,
  children,
  maxWidthClass = "max-w-3xl",
}: CosmicDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);
    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className={`m-auto w-[calc(100%-2rem)] ${maxWidthClass} max-h-[88dvh] overflow-y-auto rounded-2xl border border-[#11131A]/10 bg-white p-0 text-[#11131A] shadow-[0_30px_90px_rgba(17,19,26,0.22)]`}
    >
      <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#11131A]/10 bg-white/95 px-6 py-5 backdrop-blur-xl sm:px-8">
        <div>
          <span className="kicker">{kicker}</span>
          <h1
            id={titleId}
            className="mt-2 text-2xl font-semibold tracking-tight text-[#11131A] sm:text-3xl"
          >
            {title}
          </h1>
        </div>

        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label={`Close ${title}`}
          className="rounded-full border border-[#11131A]/12 bg-[#FAF8F5] p-2 text-[#474D5D] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] cursor-pointer"
        >
          <X size={18} />
        </button>
      </div>

      <div className="px-6 py-6 sm:px-8 sm:py-8">{children}</div>
    </dialog>
  );
}

"use client";

interface LoadingScreenProps {
  onSwitchToClassic: () => void;
}

export default function LoadingScreen({ onSwitchToClassic }: LoadingScreenProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#FAF8F5] px-6 text-center"
    >
      <div className="relative mb-8 flex h-20 w-20 items-center justify-center">
        <span className="absolute inset-0 rounded-full border-2 border-[#2563EB]/20" />
        <span className="absolute inset-2 rounded-full border-2 border-t-[#2563EB] border-r-[#F43F5E] border-b-[#10B981] border-l-transparent motion-safe:animate-spin" />
        <span className="h-3 w-3 rounded-full bg-[#2563EB]" />
      </div>

      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#2563EB]">
        Preparing Interactive Studio
      </p>
      <p className="mt-3 max-w-sm text-sm text-[#474D5D]">
        Loading the 3D workspace and interactive project artifacts.
      </p>

      <button
        type="button"
        onClick={onSwitchToClassic}
        className="mt-8 btn-ghost text-[11px] cursor-pointer"
      >
        View Classic Portfolio Instead
      </button>
    </div>
  );
}

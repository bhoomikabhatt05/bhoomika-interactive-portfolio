"use client";

interface LoadingScreenProps {
  onSwitchToClassic: () => void;
}

export default function LoadingScreen({ onSwitchToClassic }: LoadingScreenProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#100D20] px-6 text-center"
    >
      <div className="relative mb-8 flex h-20 w-20 items-center justify-center">
        <span className="absolute inset-0 rounded-full border border-[#B69AFF]/25" />
        <span className="absolute inset-2 rounded-full border border-t-[#B69AFF] border-r-[#E7A9D2]/60 border-b-transparent border-l-transparent motion-safe:animate-spin" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#B69AFF] shadow-[0_0_16px_#B69AFF]" />
      </div>

      <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#B69AFF]">
        Initializing Orbital Workspace
      </p>
      <p className="mt-3 max-w-sm text-sm text-[#C5BDD6] font-light">
        Preparing the 3D space station environment and interactive project artifacts.
      </p>

      <button
        type="button"
        onClick={onSwitchToClassic}
        className="mt-8 btn-ghost text-[11px]"
      >
        View Classic Portfolio Instead
      </button>
    </div>
  );
}

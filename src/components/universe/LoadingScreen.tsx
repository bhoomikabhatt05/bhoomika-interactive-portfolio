"use client";

interface LoadingScreenProps {
  onSwitchToClassic: () => void;
}

export default function LoadingScreen({ onSwitchToClassic }: LoadingScreenProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#060914] px-6 text-center"
    >
      <div className="relative mb-8 flex h-20 w-20 items-center justify-center">
        <span className="absolute inset-0 rounded-full border-2 border-[#00E5FF]/20" />
        <span className="absolute inset-2 rounded-full border-2 border-t-[#00E5FF] border-r-[#FF4FD8] border-b-[#10B981] border-l-transparent motion-safe:animate-spin" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#00E5FF] shadow-[0_0_16px_#00E5FF]" />
      </div>

      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#00E5FF]">
        Initializing Space Station
      </p>
      <p className="mt-3 max-w-sm text-sm text-[#94A3B8]">
        Loading the 3D observatory terminal and interactive project artifacts.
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

"use client";

interface LoadingScreenProps {
  onSwitchToClassic: () => void;
}

export default function LoadingScreen({ onSwitchToClassic }: LoadingScreenProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#0F1629] px-6 text-center"
    >
      <div className="relative mb-8 flex h-20 w-20 items-center justify-center">
        <span className="absolute inset-0 rounded-full border-2 border-[#FAF3E8]/15" />
        <span className="absolute inset-2 rounded-full border-2 border-t-[#FDBA74] border-r-[#F0A6CA] border-b-[#B8A9E8] border-l-transparent motion-safe:animate-spin" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FDBA74]" />
      </div>

      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#FDBA74]">
        Entering Bhoomika&apos;s Room
      </p>
      <p className="mt-3 max-w-sm text-sm text-[#C9C3D8]">
        Preparing the bedroom, workstation, and Coco...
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

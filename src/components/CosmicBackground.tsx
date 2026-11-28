"use client";

export default function CosmicBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute -top-36 left-[8%] w-[640px] h-[640px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(0,229,255,0.09) 0%, rgba(56,189,248,0.03) 45%, transparent 72%)",
          filter: "blur(75px)",
        }}
      />
      <div
        className="absolute top-[35%] right-[-10%] w-[580px] h-[580px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,79,216,0.08) 0%, rgba(251,191,36,0.03) 48%, transparent 72%)",
          filter: "blur(80px)",
        }}
      />
      <div
        className="absolute bottom-[-15%] left-[28%] w-[600px] h-[600px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(16,185,129,0.07) 0%, rgba(0,229,255,0.02) 48%, transparent 72%)",
          filter: "blur(80px)",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,229,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.035) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 90% 70% at 50% 0%, black 30%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 70% at 50% 0%, black 30%, transparent 78%)",
        }}
      />
    </div>
  );
}

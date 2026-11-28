"use client";

/*
 * Luminous studio backdrop with soft multi-color ambient washes
 * (cobalt, coral-rose, emerald, amber) and a fine architectural grid.
 */
export default function CosmicBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute -top-40 left-[6%] w-[640px] h-[640px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(37,99,235,0.11) 0%, rgba(6,182,212,0.04) 45%, transparent 72%)",
          filter: "blur(70px)",
        }}
      />
      <div
        className="absolute top-[30%] right-[-10%] w-[580px] h-[580px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(244,63,94,0.09) 0%, rgba(245,158,11,0.04) 48%, transparent 72%)",
          filter: "blur(75px)",
        }}
      />
      <div
        className="absolute bottom-[-15%] left-[28%] w-[600px] h-[600px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(16,185,129,0.09) 0%, rgba(37,99,235,0.03) 48%, transparent 72%)",
          filter: "blur(75px)",
        }}
      />

      {/* Crisp architectural blueprint grid */}
      <div
        className="absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(17,19,26,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(17,19,26,0.035) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 90% 70% at 50% 0%, black 35%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 70% at 50% 0%, black 35%, transparent 80%)",
        }}
      />
    </div>
  );
}

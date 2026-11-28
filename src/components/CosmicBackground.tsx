"use client";

/*
 * Static, subtle backdrop.
 * Deliberately non-animated: no twinkling stars, no pulsing nebulae —
 * keeps the page quiet and fast, and respects reduced-motion preferences.
 * Renders only as decoration behind the main content (z-0).
 */
export default function CosmicBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Faint ambient washes in the signature lilac/lavender family */}
      <div
        className="absolute top-[-20%] left-[8%] w-[720px] h-[720px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(200,162,255,0.06) 0%, rgba(200,162,255,0.02) 40%, transparent 70%)",
          filter: "blur(70px)",
        }}
      />
      <div
        className="absolute top-[40%] right-[-15%] w-[640px] h-[640px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(155,134,199,0.05) 0%, rgba(155,134,199,0.015) 45%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />
      <div
        className="absolute bottom-[-18%] left-[30%] w-[680px] h-[680px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(185,154,239,0.04) 0%, rgba(185,154,239,0.012) 45%, transparent 70%)",
          filter: "blur(75px)",
        }}
      />

      {/* Fine blueprint-style grid — hard to notice, easy to feel */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 90% 70% at 50% 0%, black 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 70% at 50% 0%, black 30%, transparent 75%)",
        }}
      />

      {/* Vertical hairlines on large screens for editorial structure */}
      <div className="hidden lg:block absolute top-0 bottom-0 left-[16.6%] w-px bg-white/[0.035]" />
      <div className="hidden lg:block absolute top-0 bottom-0 right-[16.6%] w-px bg-white/[0.035]" />
    </div>
  );
}
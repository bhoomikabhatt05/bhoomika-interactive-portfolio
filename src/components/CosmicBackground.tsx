"use client";

export default function CosmicBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute -top-36 left-[8%] w-[640px] h-[640px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(184,169,232,0.09) 0%, rgba(122,104,166,0.035) 45%, transparent 72%)",
          filter: "blur(75px)",
        }}
      />
      <div
        className="absolute top-[35%] right-[-10%] w-[580px] h-[580px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(240,166,202,0.08) 0%, rgba(253,186,116,0.035) 48%, transparent 72%)",
          filter: "blur(80px)",
        }}
      />
      <div
        className="absolute bottom-[-15%] left-[28%] w-[600px] h-[600px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(253,186,116,0.06) 0%, rgba(184,169,232,0.025) 48%, transparent 72%)",
          filter: "blur(80px)",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.3]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(184,169,232,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(184,169,232,0.035) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 90% 70% at 50% 0%, black 30%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 70% at 50% 0%, black 30%, transparent 78%)",
        }}
      />
    </div>
  );
}

"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Layers, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

interface IntroSceneProps {
  onEnterUniverse: () => void;
  onViewClassic: () => void;
}

export default function IntroScene({
  onEnterUniverse,
  onViewClassic,
}: IntroSceneProps) {
  const reduce = useReducedMotion();

  return (
    <section
      aria-label="Portfolio Introduction"
      className="relative min-h-dvh w-full overflow-hidden bg-[#100D20] flex items-center justify-center px-5 sm:px-8 py-16"
    >
      {/* Atmospheric cosmic backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -top-32 left-1/2 -translate-x-1/2 h-[540px] w-[820px] rounded-full opacity-55"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(117,82,184,0.34) 0%, rgba(33,21,58,0.22) 48%, transparent 74%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute bottom-[-18%] right-[-8%] h-[420px] w-[420px] rounded-full opacity-40"
          style={{
            background:
              "radial-gradient(circle, rgba(231,169,210,0.22) 0%, rgba(182,154,255,0.08) 45%, transparent 72%)",
            filter: "blur(70px)",
          }}
        />
        {/* Subtle orbital rings */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[640px] w-[640px] rounded-full border border-[#B69AFF]/[0.07]" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[920px] w-[920px] rounded-full border border-[#E7A9D2]/[0.05]" />
      </div>

      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-3xl w-full text-center"
      >
        <div className="inline-flex items-center gap-2.5 rounded-full border border-[#B69AFF]/25 bg-[#21153A]/60 px-4 py-1.5 backdrop-blur-md">
          <Sparkles size={13} className="text-[#E7A9D2]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B69AFF]">
            Interactive 3D Portfolio
          </span>
        </div>

        <p className="mt-8 font-mono text-xs sm:text-sm uppercase tracking-[0.24em] text-[#C5BDD6]">
          {siteConfig.name}
        </p>

        <h1 className="mt-4 text-[clamp(2.2rem,5.5vw,4.25rem)] font-semibold tracking-[-0.03em] leading-[1.06] text-[#F5F1FA] text-balance">
          {siteConfig.headline.replace("real-world problems.", "")}
          <span className="accent-word">real-world problems.</span>
        </h1>

        <p className="mt-6 mx-auto max-w-2xl text-sm sm:text-base font-mono tracking-[0.06em] text-[#C5BDD6]">
          {siteConfig.introDiscipline}
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={onEnterUniverse}
            className="btn-primary group w-full sm:w-auto cursor-pointer"
          >
            <span>Enter My Universe</span>
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>

          <button
            type="button"
            onClick={onViewClassic}
            className="btn-ghost w-full sm:w-auto cursor-pointer"
          >
            <Layers size={14} className="text-[#B69AFF]" />
            <span>View Classic Portfolio</span>
          </button>
        </div>

        <p className="mt-8 text-xs font-mono text-[#8C82A3]">
          {siteConfig.university} · {siteConfig.location}
        </p>
      </motion.div>
    </section>
  );
}

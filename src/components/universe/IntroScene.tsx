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
      className="relative min-h-dvh w-full overflow-hidden bg-[#FAF8F5] flex items-center justify-center px-5 sm:px-8 py-16"
    >
      {/* Colorful luminous studio washes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -top-36 left-[12%] h-[500px] w-[620px] rounded-full opacity-70"
          style={{
            background:
              "radial-gradient(circle, rgba(37,99,235,0.16) 0%, rgba(6,182,212,0.06) 45%, transparent 74%)",
            filter: "blur(65px)",
          }}
        />
        <div
          className="absolute top-[18%] right-[6%] h-[460px] w-[460px] rounded-full opacity-65"
          style={{
            background:
              "radial-gradient(circle, rgba(244,63,94,0.14) 0%, rgba(245,158,11,0.07) 48%, transparent 74%)",
            filter: "blur(70px)",
          }}
        />
        <div
          className="absolute bottom-[-18%] left-[32%] h-[460px] w-[560px] rounded-full opacity-65"
          style={{
            background:
              "radial-gradient(circle, rgba(16,185,129,0.13) 0%, rgba(37,99,235,0.04) 48%, transparent 74%)",
            filter: "blur(70px)",
          }}
        />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[640px] w-[640px] rounded-full border border-[#11131A]/[0.05]" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[920px] w-[920px] rounded-full border border-[#2563EB]/[0.06]" />
      </div>

      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-3xl w-full text-center"
      >
        <div className="inline-flex items-center gap-2.5 rounded-full border border-[#11131A]/10 bg-white/90 px-4 py-1.5 shadow-sm backdrop-blur-md">
          <Sparkles size={13} className="text-[#F43F5E]" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
            Interactive 3D Portfolio
          </span>
        </div>

        <p className="mt-8 font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-[#474D5D]">
          {siteConfig.name}
        </p>

        <h1 className="mt-4 text-[clamp(2.25rem,5.5vw,4.35rem)] font-semibold tracking-[-0.03em] leading-[1.06] text-[#11131A] text-balance">
          {siteConfig.headline.replace("real-world problems.", "")}
          <span className="accent-word">real-world problems.</span>
        </h1>

        <p className="mt-6 mx-auto max-w-2xl text-sm sm:text-base font-mono tracking-[0.04em] text-[#474D5D]">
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
            <Layers size={14} className="text-[#2563EB]" />
            <span>View Classic Portfolio</span>
          </button>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          <span className="chip">Swift &amp; SwiftUI</span>
          <span className="chip">UI/UX &amp; Product</span>
          <span className="chip">{siteConfig.university}</span>
        </div>
      </motion.div>
    </section>
  );
}

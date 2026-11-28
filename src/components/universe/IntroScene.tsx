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
      className="relative min-h-dvh w-full overflow-hidden bg-[#060914] flex items-center justify-center px-5 sm:px-8 py-16"
    >
      {/* Observatory galaxy ambient washes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -top-32 left-[14%] h-[480px] w-[620px] rounded-full opacity-55"
          style={{
            background:
              "radial-gradient(circle, rgba(0,229,255,0.22) 0%, rgba(56,189,248,0.06) 45%, transparent 74%)",
            filter: "blur(70px)",
          }}
        />
        <div
          className="absolute top-[18%] right-[8%] h-[440px] w-[440px] rounded-full opacity-50"
          style={{
            background:
              "radial-gradient(circle, rgba(255,79,216,0.2) 0%, rgba(251,191,36,0.07) 48%, transparent 74%)",
            filter: "blur(75px)",
          }}
        />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[640px] w-[640px] rounded-full border border-[#00E5FF]/[0.09]" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[920px] w-[920px] rounded-full border border-[#FF4FD8]/[0.07]" />
      </div>

      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-3xl w-full text-center"
      >
        <div className="inline-flex items-center gap-2.5 rounded-full border border-[#00E5FF]/30 bg-[#0B1022]/85 px-4 py-1.5 backdrop-blur-md">
          <Sparkles size={13} className="text-[#FF4FD8]" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#00E5FF]">
            Interactive 3D Space Station
          </span>
        </div>

        <p className="mt-8 font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.24em] text-[#94A3B8]">
          {siteConfig.name}
        </p>

        <h1 className="mt-4 text-[clamp(2.25rem,5.5vw,4.35rem)] font-semibold tracking-[-0.03em] leading-[1.06] text-[#F1F5F9] text-balance">
          {siteConfig.headline.replace("real-world problems.", "")}
          <span className="accent-word">real-world problems.</span>
        </h1>

        <p className="mt-6 mx-auto max-w-2xl text-sm sm:text-base font-mono tracking-[0.04em] text-[#94A3B8]">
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
            <Layers size={14} className="text-[#00E5FF]" />
            <span>View Classic Portfolio</span>
          </button>
        </div>

        <p className="mt-9 text-xs font-mono text-[#64748B]">
          {siteConfig.university} · {siteConfig.location}
        </p>
      </motion.div>
    </section>
  );
}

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
      className="relative min-h-dvh w-full overflow-hidden bg-[#0F1629] flex items-center justify-center px-5 sm:px-8 py-16"
    >
      {/* Warm anime night-sky ambient washes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -top-32 left-[14%] h-[480px] w-[620px] rounded-full opacity-45"
          style={{
            background:
              "radial-gradient(circle, rgba(184,169,232,0.22) 0%, rgba(122,104,166,0.08) 48%, transparent 74%)",
            filter: "blur(70px)",
          }}
        />
        <div
          className="absolute bottom-[-14%] right-[8%] h-[440px] w-[440px] rounded-full opacity-45"
          style={{
            background:
              "radial-gradient(circle, rgba(253,186,116,0.18) 0%, rgba(240,166,202,0.1) 48%, transparent 74%)",
            filter: "blur(75px)",
          }}
        />
      </div>

      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-3xl w-full text-center"
      >
        <div className="inline-flex items-center gap-2.5 rounded-full border border-[#FAF3E8]/15 bg-[#161F38]/85 px-4 py-1.5 backdrop-blur-md">
          <Sparkles size={13} className="text-[#FDBA74]" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FAF3E8]">
            Personal 3D Universe
          </span>
        </div>

        <p className="mt-8 font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.24em] text-[#C9C3D8]">
          {siteConfig.name}
        </p>

        <h1 className="mt-4 text-[clamp(2.25rem,5.5vw,4.35rem)] font-semibold tracking-[-0.03em] leading-[1.06] text-[#FAF3E8] text-balance">
          {siteConfig.headline.replace("real-world problems.", "")}
          <span className="accent-word">real-world problems.</span>
        </h1>

        <p className="mt-6 mx-auto max-w-2xl text-sm sm:text-base font-mono tracking-[0.04em] text-[#C9C3D8]">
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
            <Layers size={14} className="text-[#F0A6CA]" />
            <span>Skip Intro · Classic View</span>
          </button>
        </div>

        <p className="mt-9 text-xs font-mono text-[#8D88A6]">
          B.Tech CSE · {siteConfig.university} · Expected 2027
        </p>
      </motion.div>
    </section>
  );
}

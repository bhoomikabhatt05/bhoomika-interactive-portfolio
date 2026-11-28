"use client";

import { motion, Variants, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, FileDown } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const profileFacts: { label: string; value: string }[] = [
  { label: "Location", value: siteConfig.location },
  { label: "University", value: siteConfig.university },
  { label: "Currently", value: "Building iOS & digital products" },
  { label: "Focus", value: "iOS Development · UI/UX" },
  { label: "Status", value: "Open to internships & graduate roles" },
];

export default function Hero() {
  const reduce = useReducedMotion();

  const headline = (
    <h1 className="text-[clamp(2.6rem,7.5vw,5.4rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-text-primary">
      {["I build", "software", "with purpose."].map((line, i) => (
        <span key={line} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            custom={i}
            variants={reduce ? fadeUp : undefined}
            initial={reduce ? "hidden" : { y: "112%" }}
            animate={reduce ? "visible" : { y: "0%" }}
            transition={
              reduce
                ? undefined
                : { duration: 0.85, delay: 0.2 + i * 0.09, ease: [0.22, 1, 0.36, 1] }
            }
            className="block"
          >
            {i === 2 ? (
              <>
                with <span className="accent-word">purpose.</span>
              </>
            ) : (
              line
            )}
          </motion.span>
        </span>
      ))}
    </h1>
  );

  return (
    <section
      id="hero"
      className="relative min-h-dvh flex items-center pt-28 pb-24 overflow-hidden"
      aria-label="Introduction"
    >
      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-end">
          {/* Statement */}
          <div className="lg:col-span-8">
            <motion.p
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="mb-7 flex items-center gap-3"
            >
              <motion.span
                variants={fadeUp}
                className="kicker"
              >
                {siteConfig.name.toUpperCase()}
              </motion.span>
            </motion.p>

            {headline}

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="mt-8 max-w-xl"
            >
              <motion.p variants={fadeUp} className="text-base sm:text-lg text-text-secondary leading-relaxed font-light">
                I&apos;m a {siteConfig.title.toLowerCase()} who builds thoughtful{" "}
                <span className="text-text-primary font-normal">iOS experiences</span> and{" "}
                <span className="text-text-primary font-normal">reliable software</span> —
                grounded in software engineering, algorithms, APIs and product design.
              </motion.p>

              {/* Disciplines */}
              <motion.ul
                variants={fadeUp}
                className="mt-7 flex flex-wrap items-center gap-x-2 gap-y-2 text-xs sm:text-sm font-mono text-text-tertiary"
              >
                {siteConfig.discipline.split("·").map((item, i, arr) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className={i === 0 ? "text-text-secondary" : ""}>{item.trim()}</span>
                    {i < arr.length - 1 && (
                      <span className="text-nebula-lilac/50" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </li>
                ))}
              </motion.ul>

              {/* CTAs */}
              <motion.div
                variants={fadeUp}
                className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4"
              >
                <a href="#projects" className="btn-primary group">
                  <span>View my work</span>
                  <ArrowDown size={14} className="group-hover:translate-y-0.5 transition-transform" />
                </a>
                <a href={siteConfig.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost group">
                  <FileDown size={14} className="group-hover:translate-y-0.5 transition-transform" />
                  <span>Resume</span>
                </a>
                <a href="#contact" className="btn-ghost">
                  <span>Get in touch</span>
                </a>
              </motion.div>
            </motion.div>
          </div>

          {/* Profile index card */}
          <motion.aside
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div className="border-t hairline pt-6">
              <div className="flex items-center justify-between pb-4">
                <span className="index-label">PROFILE — 01</span>
                <span className="w-1.5 h-1.5 rounded-full bg-nebula-lilac opacity-80" />
              </div>

              <dl className="divide-y divide-[#11131A]/10">
                {profileFacts.map((fact) => (
                  <div key={fact.label} className="flex items-baseline justify-between gap-4 py-3.5">
                    <dt className="text-[11px] font-mono tracking-[0.14em] uppercase text-text-tertiary shrink-0">
                      {fact.label}
                    </dt>
                    <dd className="text-right text-[13px] text-text-secondary text-balance">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <a
                href={`mailto:${siteConfig.email}`}
                className="group mt-1 inline-flex items-center gap-1.5 text-xs font-mono tracking-wider text-nebula-lilac hover:text-text-primary transition-colors"
              >
                {siteConfig.email}
                <ArrowUpRight size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </motion.aside>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
      >
        <span className="text-[9px] font-mono tracking-[0.3em] text-text-tertiary uppercase">
          Scroll
        </span>
        <span className="relative block h-10 w-px bg-[#11131A]/15 overflow-hidden" aria-hidden="true">
          <motion.span
            animate={reduce ? {} : { y: [-16, 16] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-0 top-0 h-4 w-px bg-nebula-lilac"
          />
        </span>
      </motion.div>
    </section>
  );
}